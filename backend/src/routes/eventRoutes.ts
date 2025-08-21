import express,{Request,Response} from "express";
import { createEvent, deleteEvent, displayEventsOfUser, getEventSummary } from "../controllers/eventController";
import { isAuthenticated } from "../middleware/auth";

const eventRouter=express.Router()
// ! creating events 
eventRouter.post('/create/',isAuthenticated,createEvent)

// ! displaying events of logged in user
eventRouter.get('/fetch',isAuthenticated,displayEventsOfUser)

// ! displaying only particular  one event
eventRouter.get('/:eventId/summary', isAuthenticated, getEventSummary);

// !delete event
eventRouter.delete('/delete/:eid',isAuthenticated,deleteEvent)
export default eventRouter;