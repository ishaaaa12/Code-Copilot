import { Column, Entity, OneToOne, PrimaryGeneratedColumn, JoinColumn } from 'typeorm';
import { BaseAudit } from '../../utils/base-audit.dto';
import { User } from '../entity/user.entity';

@Entity()
export class UserProfile extends BaseAudit {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn()
  user: User;

  @Column({ nullable: true })
  goal: string; // e.g., "Backend Developer", "DSA Practice"

  @Column({ type: 'simple-json', nullable: true })
  preferences: Record<string, any> | null;

  @Column({ nullable: true })
  githubUsername: string;

  @Column({ nullable: true })
  leetcodeUsername: string;

  @Column({ nullable: true })
  codechefUsername: string;
}


