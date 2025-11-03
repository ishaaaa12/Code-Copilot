import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAudit } from '../../utils/base-audit.dto';
import { AuthProvider } from './auth-provider.entity';
@Entity()
export class User extends BaseAudit {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    email: string

    @Column({ unique: true })
    username: string

    @Column({ nullable: true })
    fullName: string

    @Column({ nullable: true })
    password: string

    @Column({nullable:true})
    currentStreak: number;

    @Column({nullable:true})
    longestStreak: number;

    @OneToMany(() => AuthProvider, (auth) => auth.user, { cascade: true })
    authProviders: AuthProvider[]
}
