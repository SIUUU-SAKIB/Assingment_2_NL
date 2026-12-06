import { Router } from "express";
import { authentication } from "../../middleware/authentication";
import { IUserRole } from "../user/user.interface";
import { EventController } from "./events.controller";

const router = Router()

router.post(`/`, authentication(IUserRole.organizer
), EventController.createEvent);
router.get(`/:id`, EventController.getEventById);
router.patch(`/:id`,authentication(IUserRole.organizer
), EventController.updateEvent)
router.delete(`/:id`,authentication(IUserRole.organizer), EventController.deleteEvent)
router.get(`/`,authentication(IUserRole.attendee, IUserRole.organizer),EventController.getAllEvent)
export const eventRoutes = router;