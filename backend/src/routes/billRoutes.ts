import express,{Request,Response} from 'express'
import { isAuthenticated } from '../middleware/auth';
import { addBillToBgCategory, deleteBill, getBillsForCategory, updateBill } from '../controllers/billController';

const billRouter=express.Router()

// !creation of bills
billRouter.post('/create/budgetCategory/:bid',isAuthenticated,addBillToBgCategory)
// !fetching bill for specific category
billRouter.get('/fetch/budgetCategory/:bid',isAuthenticated,getBillsForCategory)
// ! deleting bills
billRouter.delete('/delete/:bid',isAuthenticated,deleteBill)
// !updating bill
billRouter.put('/update/:bid',isAuthenticated,updateBill)

export default billRouter;