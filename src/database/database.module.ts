import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../user/entity/user.entity';
import { AuthProvider } from '../auth/entity/auth-provider.entity';
import { UserProfile } from '../user/entity/user-profile.entity';
// import { Activity } from '../tracker/entity/activity.entity';
// import { UserStats } from 'src/tracker/entity/user-stats.entity';

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
        }),
        TypeOrmModule.forRoot({
            type: 'mysql',
            host: process.env.DB_HOST,
            username: process.env.DB_USERNAME,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_DATABASE,
            entities: [User, AuthProvider, UserProfile],
            synchronize: true,
            logging: true
        }),
    ]
})
export class DatabaseModule { }