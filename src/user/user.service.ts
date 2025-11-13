import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entity/user.entity';
import { UserProfile } from './entity/user-profile.entity';
import { UpdatePreferencesDto } from './dto/update-preferences.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User) private readonly usersRepository: Repository<User>,
    @InjectRepository(UserProfile) private readonly profilesRepository: Repository<UserProfile>,
  ) {}

  async getProfile(userId: number): Promise<UserProfile> {
    const user = await this.usersRepository.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');
    let profile = await this.profilesRepository.findOne({ where: { user: { id: userId } }, relations: ['user'] });
    if (!profile) {
      profile = this.profilesRepository.create({ user });
      profile = await this.profilesRepository.save(profile);
    }
    return profile;
  }

  async updateProfile(userId: number, dto: UpdatePreferencesDto): Promise<UserProfile> {
    const profile = await this.getProfile(userId);
    Object.assign(profile, dto);
    return await this.profilesRepository.save(profile);
  }
}


