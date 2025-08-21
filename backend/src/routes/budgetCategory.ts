import express,{ Request,Response } from "express";
import { isAuthenticated } from "../middleware/auth";
import { createBudgetCategory, deleteBudgetCategory, getBudgetCategoryForEvents, updateBudgetCategory } from "../controllers/bgCategoryController";

const budgetCategoryRouter=express.Router()

// creating budget category
budgetCategoryRouter.post('/create/event/:eventId',isAuthenticated,createBudgetCategory)

// editing budgetcategory
budgetCategoryRouter.put('/update/bc/:BudgetCategoryId',isAuthenticated,updateBudgetCategory)

// Fetching all budgetcategory by id
budgetCategoryRouter.get('/fetch/event/:eventId',isAuthenticated,getBudgetCategoryForEvents)

// Deleting BudgertCategory
budgetCategoryRouter.delete('delete/:BudgetCategoryId',isAuthenticated,deleteBudgetCategory)
export default budgetCategoryRouter