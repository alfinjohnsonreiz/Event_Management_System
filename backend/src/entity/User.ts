import { Entity,Column,PrimaryGeneratedColumn, BaseEntity, OneToMany } from "typeorm";
import { Event } from "./Event";

@Entity()
export class User extends BaseEntity{

    @PrimaryGeneratedColumn()
    uid!:number

    @Column()
    name!:string

    @Column({
        unique:true
    }
    )
    email!:string

    @Column()
    password!:string

    @OneToMany(
        ()=>Event,
        (event)=>event.user
    )
    events!:Event[];
}