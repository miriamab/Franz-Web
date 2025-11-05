import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('Nutzer')
export class Account {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    adresse: string;

    @Column({ unique: true })
    email: string;

    @Column()
    passwordHash: string;

    @Column('decimal', { precision: 10, scale: 2 })
    kontostand: number;

    @Column()
    levelId: number;
}