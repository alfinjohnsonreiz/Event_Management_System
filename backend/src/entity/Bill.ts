import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  BaseEntity,
  ManyToOne,
} from "typeorm";
import { BudgetCategory } from "./BudgetCategory";

@Entity()
export class Bill extends BaseEntity {
  @PrimaryGeneratedColumn()
  bid!: number;

  @Column()
  amount!: number;

  @Column()
  description!: string;

  @Column()
  date!: Date;

  @ManyToOne(() => BudgetCategory, (bcategory) => bcategory.bills, {
    onDelete: "CASCADE", 
  })
  budgetcategory!: BudgetCategory;
}
