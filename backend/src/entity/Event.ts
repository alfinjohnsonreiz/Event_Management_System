import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  BaseEntity,
  ManyToOne,
  OneToMany,
} from "typeorm";
import { User } from "./User";
import { BudgetCategory } from "./BudgetCategory";

@Entity()
export class Event extends BaseEntity {
  @PrimaryGeneratedColumn()
  eid!: number;

  @Column()
  eventname!: string;

  @Column()
  totalBudget!: number;

  @Column()
  date!: Date;

  // !user
  @ManyToOne(() => User, (user) => user.events)
  user!: User;

  @OneToMany(() => BudgetCategory, (bcategory) => bcategory.event,)
  budgetcategories!: BudgetCategory[];
}
