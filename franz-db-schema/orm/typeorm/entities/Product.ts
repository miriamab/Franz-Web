import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('Produkt')
export class Product {
    @PrimaryGeneratedColumn()
    produktId: number;

    @Column()
    verkaeuferId: number;

    @Column('decimal')
    originalpreis: number;

    @Column()
    verfuegbarkeitsmenge: number;

    @Column()
    zustand: string;

    @Column()
    kategorieId: number;

    @Column('text', { array: true })
    bilder: string[];
}