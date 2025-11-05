import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './User';

@Entity('Historie_Bestellung')
export class Order {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => User, user => user.orders)
    buyer: User;

    @Column()
    date: Date;

    @Column()
    invoiceNumber: string;

    @Column()
    shippingAddress: string;

    @Column()
    orderStatus: string;
}