import { HashService } from '../utils/hash-service';
import { AuthProvider } from './entity/auth-provider.entity';
import { User } from './entity/user.entity';
import { LocalSignUpDto } from './dto/local-signup.dto';
import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Entity } from 'typeorm';

@Injectable()
export class AuthService {
  constructor(
    private hashService: HashService,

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
      ...localSignupDto,
      password:hashedPassword
    });
    return await this.usersRepository.save(user);

    // const provider=await this
  }
}
