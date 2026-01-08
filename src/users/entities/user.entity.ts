import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Flight } from "../../flights/entities/flight.entity";


@Entity('user')
export class User {
    @PrimaryGeneratedColumn()
    id: number;   
    
    @Column({ type: 'varchar', length: 50 })
    name: string;

    @Column({ type: Number, length: 150})
    age: number;

    @OneToOne(()=> Flight, (flight)=> flight.user)
    @JoinColumn()
    fligth: Flight
}
