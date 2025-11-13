import { MailService } from '../email-service/mail.service';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HashService } from '../utils/hash-service';
import { User } from '../user/entity/user.entity';
import { LocalSignUpDto } from './dto/local-signup.dto';
import { AuthProvider } from './entity/auth-provider.entity';

@Injectable()
export class AuthService {
  constructor(
    private hashService: HashService,
    private jwtService: JwtService,
    private configService: ConfigService,
    private mailService:MailService,

    @InjectRepository(User)
    private usersRepository: Repository<User>,

    @InjectRepository(AuthProvider)
    private authProviderRepository: Repository<AuthProvider>,
  ) { }

  async signup(localSignupDto: LocalSignUpDto) {
    const existingUser = await this.usersRepository.findOne({
      where: [
        { email: localSignupDto.email },
        { username: localSignupDto.username }
      ]
    });
    if (existingUser) {
      throw new ConflictException('User already exists');
    }

    const salt = await this.hashService.generateSalt();
    const hashedPassword = await this.hashService.hashPassword(localSignupDto.password, salt);

    const user: User = this.usersRepository.create({
      ...localSignupDto
    });
    await this.usersRepository.save(user);

    const provider = this.authProviderRepository.create({
      provider: 'local',
      providerUserId: user.id,
      user,
      password: hashedPassword
    })
    await this.authProviderRepository.save(provider);
    await this.mailService.sendWelcomeEmail(user.email, user.username);

    return this.usersRepository.find({
      where: [
        { email: localSignupDto.email },
        { username: localSignupDto.username }
      ],
      relations: {
        authProviders: true
      }
    })
  }

  async validateUser(identifier: string, password: string): Promise<any> {
    const user = await this.usersRepository.findOne({
      where: [{ email: identifier }, { username: identifier }],
      relations: ['authProviders']
    });

    if (!user)
      throw new NotFoundException('User not found')

    const localProvider = user.authProviders.find(
      provider => provider.provider == 'local'
    );

    if (!localProvider || !localProvider.password)
      throw new UnauthorizedException("Invalid credentials");

    const isValid = await this.hashService.comparePassword(password, localProvider.password)
    return isValid ? user : null;
  }

  async generateToken(payload) {
    const accessToken = await this.jwtService.signAsync(payload, {
      secret: this.configService.get('JWT_ACCESS_TOKEN_SECRET'),
      expiresIn: this.configService.get('JWT_ACCESS_TOKEN_EXPIRES')
    })

    const refreshToken = await this.jwtService.signAsync(payload, {
      secret: this.configService.get<string>('JWT_REFRESH_TOKEN_SECRET'),
      expiresIn: this.configService.get('JWT_REFRESH_TOKEN_EXPIRES')
    })

    return { accessToken, refreshToken };

  }
  async login(user: User) {
    const payload = { id: user.id };
    const { accessToken, refreshToken } = await this.generateToken(payload);

    const authProvider = await this.authProviderRepository.findOne({
      where: {
        user: { id: user.id },
        provider: 'local'
      }
    })

    if (!authProvider)
      throw new UnauthorizedException("Auth provider not found");

    const hashedRefreshToken = await this.hashService.hashToken(
      refreshToken,
      await this.hashService.generateSalt()
    );

    authProvider.refreshToken = hashedRefreshToken;
    await this.authProviderRepository.save(authProvider);

    return {
      identifier: user.username || user.email,
      accessToken: accessToken,
      refreshToken: refreshToken
    }
  }
}