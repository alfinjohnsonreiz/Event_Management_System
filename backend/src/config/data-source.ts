import { DataSource } from "typeorm";
import { User } from "../entity/User";
import { Event } from "../entity/Event";
import { BudgetCategory } from "../entity/BudgetCategory";
import { Bill } from "../entity/Bill";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: "localhost",
  port: 5432,
  username: "taskeventuser",
  password: "taskevent123",
  database: "taskevent_db",
  synchronize: true,
  logging: false,
  entities: [User,Event,BudgetCategory,Bill],
  migrations: [],
  subscribers: [],
});
