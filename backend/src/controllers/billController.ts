import { Request, Response } from "express";
import { serviceAddBill, serviceGetBillById } from "../services/billService";
import {
  serviceGetBudgetCategoriesByEvent,
  serviceGetBudgetCategoryById,
} from "../services/bgCServices";
import { log } from "node:console";

export const addBillToBgCategory = async (req: any, res: Response) => {
  try {
    const bid = parseInt(req.params.bid);
    const { amount, description, date } = req.body;

    // Validate and parse date
    if (!date || isNaN(Date.parse(date))) {
      return res.status(400).json({ msg: "Invalid or missing event date" });
    }

    const eventDate = new Date(date);

    const uid = req.user?.uid;
    if (!uid)
      return res.status(401).json({ success: false, msg: "Unauthorized" });

    const bgCategoryExists = await serviceGetBudgetCategoryById(bid);
    if (!bgCategoryExists) {
      return res
        .status(404)
        .json({ success: false, msg: "Cannot find budget category" });
    }

    //! Check if the event belongs to the logged-in user
    // console.log(bgCategoryExists);

    if (bgCategoryExists.event.user.uid !== uid) {
      return res
        .status(403)
        .json({ success: false, msg: "UnAuthorized: Access denied" });
    }

    const allocated = bgCategoryExists.allocated; // for an budgetcategory
    const totalEventBudget = bgCategoryExists.event.totalBudget; // for an event

    // ! Finding sum of existing bills
    const totalBills = bgCategoryExists.bills ?? []; //!its an array

    const totalBillSum = totalBills.reduce((acc, bill) => {
      return acc + bill.amount;
    }, 0);

    const totalAfterAdding = totalBillSum + parseInt(amount);

    //! Check if total event budget is exceeded
    //TODO Get all budget categories for the event, including their bills:
    const allBudgetCategories = await serviceGetBudgetCategoriesByEvent(
      bgCategoryExists.event.eid
    );
    console.log("All budget category", allBudgetCategories);
    //TODO Calculate total bills across all categories of the event:
    const totalEventBills = allBudgetCategories.reduce((sum, category) => {
      const catSum = (category.bills ?? []).reduce(
        (acc, bill) => acc + bill.amount,
        0
      );
      return sum + catSum;
    }, 0);

    const eventTotalAfterAdding = totalEventBills + parseInt(amount);

    // Add bill anyway
    const newBill = await serviceAddBill(
      parseInt(amount),
      description,
      eventDate,
      bid
    );
    newBill.budgetcategory = bgCategoryExists;
    await newBill.save();

    let warnings: string[] = [];
    // Check for budget categpry overage
    if (totalAfterAdding > allocated) {
      const excess = totalAfterAdding - allocated;
      warnings.push(
        `⚠️ Category budget exceeded by ₹${excess} ,Category budget is ${allocated}`
      );
    }

    //check for total event budget overage
    if (eventTotalAfterAdding > totalEventBudget) {
      const excess = eventTotalAfterAdding - totalEventBudget;
      warnings.push(
        `⚠️ Total event budget exceeded by ₹${excess} event budget is ${totalEventBudget}`
      );
    }
    console.log("allBudgetCategories", allBudgetCategories);
    console.log("totalEventBills", totalEventBills);
    console.log("eventTotalAfterAdding", eventTotalAfterAdding);
    console.log("event totalBudget", totalEventBudget);
    console.log("category allocated", allocated);
    console.log("totalAfterAdding", totalAfterAdding);

    return res.status(200).json({
      success: true,
      msg: "Bill added successfully",
      warnings,
      bill: newBill,
      categoryBudget: {
        allocated,
        used: totalBillSum,
        afterAdding: totalAfterAdding,
        exceededBy:
          totalAfterAdding > allocated ? totalAfterAdding - allocated : 0,
      },
      eventBudget: {
        total: totalEventBudget,
        used: totalEventBills,
        afterAdding: eventTotalAfterAdding,
        exceededBy:
          eventTotalAfterAdding > totalEventBudget
            ? eventTotalAfterAdding - totalEventBudget
            : 0,
      },
    });
  } catch (error) {
    console.error("Error adding bill:", error);
    return res
      .status(500)
      .json({ msg: "Internal Server Error", success: false });
  }
};

export const deleteBill = async (req: Request, res: Response) => {
  try {
    const bid = parseInt(req.params.bid);
    const bill = await serviceGetBillById(bid);
    if (!bill) {
      return res.status(404).json({ success: false, msg: "Bill not found" });
    }

    await bill.remove(); // or Bill.delete(bid) if repository

    return res
      .status(200)
      .json({ success: true, msg: "Bill deleted successfully" });
  } catch (error) {
    console.error("Error deleting bill:", error);
    return res
      .status(500)
      .json({ success: false, msg: "Internal Server Error" });
  }
};

// controller
//! API to get all bills for a specific category.

export const getBillsForCategory = async (req: Request, res: Response) => {
  try {
    const bid = parseInt(req.params.bid);
    const budgetcategory = await serviceGetBudgetCategoryById(bid);
    if (!budgetcategory) {
      return res
        .status(404)
        .json({ msg: "Category not found", success: false });
    }

    return res.status(200).json({
      success: true,
      bills: budgetcategory.bills,
      budgetCategory: {
        name: budgetcategory.name,
        allocated: budgetcategory.allocated,
        bcid: budgetcategory.bcid,
      },
    });
  } catch (error) {
    return res
      .status(500)
      .json({ msg: "Internal Server Error", success: false });
  }
};

export const updateBill = async (req: Request, res: Response) => {
  try {
    const bid = parseInt(req.params.bid);
    console.log(bid);
    
    const bill = await serviceGetBillById(bid);

    if (!bill) {
      return res.status(404).json({ success: false, msg: "Bill not found" });
    }

    // Update fields, including date
    bill.amount = req.body.amount || bill.amount;
    bill.description = req.body.description || bill.description;

    if (req.body.date) {
      // Convert string to Date object if needed
      bill.date = new Date(req.body.date);
    }

    await bill.save();

    return res
      .status(200)
      .json({ success: true, msg: "Updated successfully", bill });
  } catch (error) {
    console.log("Error updating bill:", error);
    return res
      .status(500)
      .json({ success: false, msg: "Internal Server Error" });
  }
};
