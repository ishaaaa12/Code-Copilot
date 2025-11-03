import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAudit } from '../../utils/base-audit.dto';
import { User } from './user.entity';
@Entity()
export class AuthProvider extends BaseAudit {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => User, (user) => user.authProviders, { onDelete: 'CASCADE' })
    user: User;

    @Column()
    provider: 'local' | 'google' | 'github'

    @Column()
    providerUserId: string;

    @Column({ nullable: true })
    accessToken: string;

    @Column({ nullable: true })
    refreshToken: string;

}