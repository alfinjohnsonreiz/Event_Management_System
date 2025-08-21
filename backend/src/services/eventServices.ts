import { Event } from "../entity/Event";

export const serviceCreateEvent = (
  eventname: any,
  totalBudget: any,
  date: any,
  userExists: any
): Event => {
  const newEvent = new Event();
  newEvent.eventname = eventname;
  newEvent.totalBudget = totalBudget;
  newEvent.date = date;
  newEvent.user = userExists;
  return newEvent;
};

export const serviceGetAllEventByUser = async (userId: any) => {
  try {
    const events = await Event.find({
      where: { user: { uid: userId } },
      relations: ["budgetcategories"], // optional
    });

    if (!events || events.length === 0) {
      console.log("No events found for user");
      return [];
    }

    return events;
  } catch (error) {
    console.log("Error in getting all events", error);
  }
};

export const serviceGetEventById = async (eventId: any) => {
  try {
    return await Event.findOne({ where: { eid: eventId }, relations:["user"]});
  } catch (error) {
    console.log("Error in getting  events", error);
  }
};
export const serviceGetEventByName = async (eventname: any) => {
  try {
    return await Event.findOne({ where: { eventname: eventname } });
  } catch (error) {
    console.log("Error in getting  events", error);
  }
};
