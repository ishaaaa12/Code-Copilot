import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { AuthProvider } from './entity/auth-provider.entity';
import { HashService } from '../utils/hash-service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { UserModule } from 'src/user/user.module';
import { MailModule } from 'src/email-service/mail.module';
import { PassportModule } from '@nestjs/passport';
import { User } from 'src/user/entity/user.entity';
import { LocalStrategy } from './strategy/local.strategy';

@Module({
  imports: [
    ConfigModule,
    MailModule,
    PassportModule.register({
      defaultStrategy:'jwt'
    }),
    JwtModule.registerAsync({
      inject:[ConfigService],
      global:true,
      useFactory:(configservice:ConfigService)=>{
        return{
          secret:configservice.get('JWT_ACCESS_TOKEN_SECRET'),
          signOptions:{expiresIn:configservice.get('JWT_ACCESS_TOKEN_EXPIRES')}
        }
      }
    }),
    TypeOrmModule.forFeature([User,AuthProvider])],
  controllers: [AuthController],
  providers: [AuthService, HashService, LocalStrategy],
})
export class AuthModule {}
