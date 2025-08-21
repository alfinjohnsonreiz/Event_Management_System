import "reflect-metadata";
import { connectDB } from "./config/connectDB";
import express from "express";
import cors from 'cors'
import userRouter from "./routes/userRoutes";
import eventRouter from "./routes/eventRoutes";
import budgetCategoryRouter from "./routes/budgetCategory";
import billRouter from "./routes/billRoutes";
const PORT = 5000;

const app = express();
app.use(express.json())
app.use(cors())

const port = 4545;
const startserver = async () => {
  try {
    await connectDB();

    //!user
    app.use("/user", userRouter);
    //!event
    app.use('/events',eventRouter)
    //!budgetcategpry
    app.use('/bc',budgetCategoryRouter)
    //!bill
    app.use('/bill',billRouter)
    app.listen(port, () => {
      console.log(`Server is running on ${port}`);
    });
  } catch (error) {
    console.log("Error starting server:", error);
  }
};

startserver();
