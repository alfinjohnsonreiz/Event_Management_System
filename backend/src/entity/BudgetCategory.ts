import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  BaseEntity,
  ManyToOne,
  OneToMany,
} from "typeorm";
import { Event } from "./Event";
import { Bill } from "./Bill";

@Entity()
export class BudgetCategory extends BaseEntity {
  @PrimaryGeneratedColumn()
  bcid!: number;

  @Column()
  name!: string;

  @Column()
  allocated!: number;

  @ManyToOne(() => Event, (event) => event.budgetcategories, {
    onDelete: "CASCADE",
  })
  event!: Event;

  // ! bill
  @OneToMany(() => Bill, (bill) => bill.budgetcategory)
  bills!: Bill[];
}
