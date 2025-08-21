import { Request, Response } from "express";
import { BudgetCategory } from "../entity/BudgetCategory";
import { serviceGetEventById } from "../services/eventServices";
import {
  serviceCreateBudgetCategory,
  serviceDeleteBudgetCategory,
  serviceGetBudgetCategoriesByEvent,
  serviceGetBudgetCategoryById,
  serviceUpdateBudgetCategory,
} from "../services/bgCServices";

export const createBudgetCategory = async (req: any, res: any) => {
  try {
    const { name, allocated } = req.body;
    console.log(typeof allocated); //! string change to number

    const { eventId } = req.params;
    console.log(typeof eventId); // "string"
    const inteventId = parseInt(eventId);

    // !Logic for adding budget categories
    // Step 1: Get event
    const eventExits = await serviceGetEventById(inteventId);
    if (!eventExits)
      return res.status(401).json({ msg: "No event exits", success: false });

    //!authorization of user
    if (eventExits.user.uid !== req.user.uid) {
      return res.status(403).json({ msg: "Unauthorized: not your event" });
    }

    // step 2: Get existing categories for this event
    const existingCategories = await serviceGetBudgetCategoriesByEvent(eventId);

    // !Checking existing categories have same name of budget category
    const nameExists = existingCategories.find(
      (cat) => cat.name.toLowerCase() === name.toLowerCase()
    );

    if (nameExists) {
      return res.status(400).json({
        msg: `Same Budget Name exists, use another`,
        success: false,
      });
    }
    // step 3: Calculate current total allocated
    const totalAllocatedSoFar = existingCategories.reduce(
      (sum, category) => sum + category.allocated,
      0
    );

    //TODO step 4: Check if adding this new allocated will exceed event's budget
    if (totalAllocatedSoFar + parseInt(allocated) > eventExits.totalBudget) {
      return res.status(400).json({
        msg: `Allocated amount exceeds event budget. Available: ${
          eventExits.totalBudget - totalAllocatedSoFar
        }`,
        success: false,
      });
    }

    const newBudgetCategory = await serviceCreateBudgetCategory(
      name,
      allocated,
      eventExits
    );
    if (!newBudgetCategory) {
      return res
        .status(501)
        .json({ msg: "Error creating budget category", success: false });
    }

    res.status(201).json({
      msg: "Succesfully created budget category",
      budgetcategory: newBudgetCategory,
      success: true,
    });
  } catch (error) {
    console.log("Error in bc controller");
    res.status(500).json({ msg: "Internal Server Error", success: false });
  }
};

export const updateBudgetCategory = async (req: any, res: any) => {
  try {
    console.log("Call hit fist from updatedbg");
    const { name, allocated } = req.body;
    const { BudgetCategoryId } = req.params;
    const intCategoryId = parseInt(BudgetCategoryId);

    //! step 1: get existing budget category
    const existingBudgetCategory = await serviceGetBudgetCategoryById(
      intCategoryId
    );
    if (!existingBudgetCategory) {
      return res
        .status(404)
        .json({ msg: "Budget category not found", success: false });
    }
    // TODO if we want to update this budgetcategory
    // TODO we should know about the other budget categories associated with same event
    // TODO find the events total allocated and also others budgetcategory total amount
    // TODO then only we can update this specific
    //! step 2: get the event related to the category
    console.log(existingBudgetCategory);
    if (!existingBudgetCategory.event || !existingBudgetCategory.event.eid) {
      return res.status(404).json({
        msg: "Event relation missing in budget category",
        success: false,
      });
    }
    console.log(existingBudgetCategory.event.eid);
    const event = await serviceGetEventById(existingBudgetCategory.event.eid);

    if (!event) {
      return res
        .status(404)
        .json({ msg: "Associated event not found", success: false });
    }
    //!authorization of user
    // ! authorization token user and event user are same (owner)
    if (event.user.uid !== req.user.uid) {
      return res.status(403).json({ msg: "Unauthorized: not your event" });
    }
    // TODO so get all budget categories of event
    const allCategories = await serviceGetBudgetCategoriesByEvent(event.eid);
    console.log("call hit");
    //TODO then check the allocated amouint all budgetcategories
    // ! exclude the current budgetcategory item
    const updateBudgetCategory = allCategories.filter(
      (bgcat) => bgcat.bcid !== intCategoryId
    );
    // ! find the total amount of all other budgetcategpries
    const totalOtherAllocated = updateBudgetCategory.reduce((sum, bgcat) => {
      return sum + bgcat.allocated;
    }, 0);

    if (totalOtherAllocated + allocated > event.totalBudget) {
      return res.status(400).json({
        msg: `Updated allocation exceeds event budget. Available: ${
          event.totalBudget - totalOtherAllocated
        }`,
        success: false,
      });
    }

    // ! go with updation
    const updatedBudgetCategory = await serviceUpdateBudgetCategory(
      intCategoryId,
      {
        name,
        allocated,
      }
    );
    if (!updatedBudgetCategory) {
      return res
        .status(500)
        .json({ msg: "Failed to update budget category", success: false });
    }
    res.status(200).json({
      msg: "Budget category updated successfully",
      category: updatedBudgetCategory,
      success: true,
    });
  } catch (error) {
    console.log("Error in bc controller", error);
    res.status(500).json({ msg: "Internal Server Error", success: false });
  }
};

export const deleteBudgetCategory = async (req: any, res: any) => {
  try {
    const bcid = parseInt(req.params.BudgetCategoryId);
    const deleting = await serviceDeleteBudgetCategory(bcid);
    if (!deleting)
      return res.status(401).json({
        msg: "Cannot delete the budget category ",
        success: false,
      });
    return res.status(201).json({
      msg: "Deleted succesfully ",
      success: true,
    });
  } catch (error) {
    console.log("Error in bc controller", error);
    res.status(500).json({ msg: "Internal Server Error", success: false });
  }
};

// ! ---00
export const getBudgetCategoryForEvents = async (
  req: Request,
  res: Response
) => {
  try {
    const eventId = parseInt(req.params.eventId);
    const existingCategories = await serviceGetBudgetCategoriesByEvent(eventId);
    res.json({ budgetcategories: existingCategories });
  } catch (error) {
    console.log("Error in bc controller");
    res.status(500).json({ msg: "Internal Server Error" });
  }
};
