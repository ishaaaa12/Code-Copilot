import { Entity, CreateDateColumn, Column } from 'typeorm';
@Entity()
export class BaseAudit{
    @CreateDateColumn()
    createdAt:Date;

    @Column({nullable:true})
    updatedAt:Date
}