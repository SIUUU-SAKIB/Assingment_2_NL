import { Router } from "express";
import { BookingController } from "./bookings.controller";
import { authentication } from "../../middleware/authentication";
import { IUserRole } from "../user/user.interface";

const router = Router();
router.post(`/`,authentication(IUserRole.ATTENDEE, IUserRole.ORGANIZER), BookingController.createBookings)
router.get(`/`,authentication(IUserRole.ATTENDEE, IUserRole.ORGANIZER), BookingController.getUserBookings)
router.patch(`/:id/cancel`, authentication(IUserRole.ATTENDEE, IUserRole.ORGANIZER), BookingController.cancelBooking)
export const BookingRoutes = router;