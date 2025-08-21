import { Bill } from "../entity/Bill";

export const serviceAddBill = async (
  amount: any,
  description: any,
  date: any,
  bgcategory: any
) => {
  const newBill = new Bill();
  newBill.amount = amount;
  newBill.description = description;
  newBill.date = date;
  newBill.budgetcategory = bgcategory;
  return await newBill.save();
};

export const serviceGetBillById = async (bid: number) => {
  try {
    const bill = await Bill.findOneBy({ bid });
    return bill; // return the found bill
  } catch (error) {
    console.log("Error in Finding Bill", error);
    return null; // explicitly return null on error
  }
};
