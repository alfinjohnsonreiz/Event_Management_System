import { BudgetCategory } from "../entity/BudgetCategory";
import { AppDataSource } from "../config/data-source";

export const serviceCreateBudgetCategory = async (
  name: any,
  allocated: any,
  eventExits: any
) => {
  try {
    const budgetCategoryRepo = AppDataSource.getRepository(BudgetCategory);

    const newBudgetCategory = new BudgetCategory();
    newBudgetCategory.name = name;
    newBudgetCategory.allocated = allocated;
    newBudgetCategory.event = eventExits;
    return await budgetCategoryRepo.save(newBudgetCategory);
  } catch (error) {
    console.log("Error in bc services", error);
  }
};

//! evide oru event nte full categories array pole kittum
export const serviceGetBudgetCategoriesByEvent = async (eventId: any) => {
  return await BudgetCategory.find({
    where: {
      event: { eid: eventId },
    },
    relations: ["event", "bills"], // load event and bills fully
  });
};

//TODO updating BudgetCategory
export const serviceUpdateBudgetCategory = async (
  bcid: number,
  updateData: {
    name?: string;
    allocated?: number;
  }
) => {
  return await BudgetCategory.update(bcid, updateData);
};

// ! by using budgetcategory id we are fetching the budgetcategory
//! also take the raltions event and bills
export const serviceGetBudgetCategoryById = async (bcID: any) => {
  return await BudgetCategory.findOne({
    where: { bcid: bcID },
    relations: ["event", "event.user", "bills"],
  });
};

// TODO deleting budgetCategory
export const serviceDeleteBudgetCategory = async (bcID: any) => {
  try {
    const existingBC = await BudgetCategory.findOneBy({ bcid: bcID });

    if (!existingBC) {
      return { success: false, message: "Budget category not found" };
    }

    await BudgetCategory.delete(bcID);

    return { success: true, message: "Budget category deleted" };
  } catch (error) {
    console.error("Error deleting budget category:", error);
    return { success: false, message: "Server error while deleting" };
  }
};
