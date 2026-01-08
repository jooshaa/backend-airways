import { Column, Entity, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "../../users/entities/user.entity";

@Entity('flight')
export class Flight {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    companyName: string;

    @Column()
    flightNum: string;

    @Column({ type: 'timestamp' })
    departureTime: Date;

    @Column({ type: 'timestamp' })
    arrivalTime: Date;

    @OneToOne(() => User, user => user.fligth)
    user: User;
}
