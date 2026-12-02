import { Router } from "express";
import { authentication } from "../../middleware/authentication";
import { IUserRole } from "../user/user.interface";
import { EventController } from "./events.controller";

const router = Router();
router.post(`/`, authentication(IUserRole.ORGANIZER), EventController.createEvent)
export const eventRoutes = router;