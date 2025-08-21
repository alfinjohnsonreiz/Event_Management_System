import { Request, Response } from "express";
import {
  serviceFindUserByEmail,
  serviceFindUserById,
} from "../services/userServices";
import { Event } from "../entity/Event";
import {
  serviceCreateEvent,
  serviceGetAllEventByUser,
  serviceGetEventById,
} from "../services/eventServices";
import { serviceGetBudgetCategoriesByEvent } from "../services/bgCServices";

// TODO creating event
export const createEvent = async (req: any, res: Response) => {
  try {
    const { eventname, totalBudget, date } = req.body;
    const user = req.user;
    if (!user)
      return res
        .status(404)
        .json({ msg: "user not found in token", success: false });
    const { uid, name, email } = user;
    const userExists = await serviceFindUserByEmail(email);
    // Validate and parse date
    if (!date || isNaN(Date.parse(date))) {
      return res
        .status(400)
        .json({ msg: "Invalid or missing event date", success: false });
    }

    const eventDate = new Date(date);

    const newEvent = serviceCreateEvent(
      eventname,
      totalBudget,
      eventDate,
      userExists
    );
    await newEvent.save();
    return res.json({ msg: `Event created ${newEvent}`, success: true });
  } catch (error) {
    console.log("Error from controller", error);
    res.status(500).json({ msg: "Internal Server Error", success: false });
  }
};
//TODO displaying events of logged in user
export const displayEventsOfUser = async (req: any, res: any) => {
  try {
    const user = req.user; //! from token
    if (!user)
      return res
        .status(404)
        .json({ msg: "user not found in token", success: false });
    const { uid, name, email } = user;

    const events = await serviceGetAllEventByUser(uid);
    console.log(events);

    if (!events)
      return res.status(404).json({ msg: "no events found", success: false });
    res.status(201).json({
      success: true,
      msg: "events fetched succes",
      events: events || [],
    });
  } catch (error) {
    console.log("Error in controller Fetching Events of user", error);
    res.status(500).json({ msg: "Internal Server Error", success: false });
  }
};

// !Particular event by using event id
export const getEventSummary = async (req: any, res: Response) => {
  try {
    const eventId = parseInt(req.params.eventId);
    const uid = req.user?.uid;

    const event = await serviceGetEventById(eventId);
    if (!event) {
      return res.status(404).json({ success: false, msg: "Event not found" });
    }

    //! authorization checking logging user is owner of event
    if (event.user.uid !== uid) {
      return res.status(403).json({ success: false, msg: "Unauthorized" });
    }

    //!array of budgetcategories of an event
    const budgetcategories = await serviceGetBudgetCategoriesByEvent(eventId);

    //! Calculate total allocated food , stage , photo .
    const totalAllocated = budgetcategories.reduce(
      (sum, bcat) => sum + bcat.allocated,
      0
    );

    //! Calculate total spent on all categories
    // TODO oro category edukum athinte motham bill edkum
    // TODO then find ing the sum of it
    const totalSpent = budgetcategories.reduce((sum, cat) => {
      const bills = cat.bills ?? [];
      const catTotal = bills.reduce(
        (billSum, bill) => billSum + bill.amount,
        0
      );
      return sum + catTotal;
    }, 0);

    const remaining = event.totalBudget - totalSpent;

    const categoryDetails = budgetcategories.map((cat) => {
      const totalBillAmount = cat.bills.reduce(
        (sum, bill) => sum + bill.amount,
        0
      );
      const isOverBudget = totalBillAmount > cat.allocated;
      const exceededAmount = isOverBudget ? totalBillAmount - cat.allocated : 0;

      return {
        name: cat.name,
        bid: cat.bcid, //! for using the id budgetCategory
        allocated: cat.allocated,
        totalBillAmount,
        isOverBudget,
        exceededAmount,
        bills: cat.bills.map((bill) => ({
          bid: bill.bid,
          amount: bill.amount,
          description: bill.description,
          date: bill.date,
        })),
      };
    });

    return res.status(200).json({
      success: true,
      event: {
        name: event.eventname,
        totalBudget: event.totalBudget,
      },
      summary: {
        totalAllocated,
        totalSpent,
        AllbudgetCategoryActuallyAllocated: totalAllocated,
        remaining,
        budgetExceeded: totalSpent > event.totalBudget,
      },
      categories: categoryDetails, // 💡 include detailed categories here
    });
  } catch (error) {
    console.error("Error fetching event summary:", error);
    return res
      .status(500)
      .json({ success: false, msg: "Internal Server Error" });
  }
};

export const deleteEvent = async (req: Request, res: Response) => {
  try {
    const eid = parseInt(req.params.eid);
    console.log(eid);

    if (isNaN(eid)) {
      return res.status(400).json({ message: "Invalid event ID" });
    }

    const result = await Event.delete(eid);

    if (result.affected === 0) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.status(200).json({ message: "Event deleted successfully" });
  } catch (error) {
    console.error("Error deleting event:", error);
    res.status(500).json({ message: "Server error" });
  }
};
