import { Router } from "express";
import { BookingController } from "./bookings.controller";
import { authentication } from "../../middleware/authentication";
import { IUserRole } from "../user/user.interface";

const router = Router();
router.post(`/`,authentication(IUserRole.attendee, IUserRole.organizer), BookingController.createBookings)
router.get(`/`,authentication(IUserRole.attendee, IUserRole.organizer), BookingController.getUserBookings)
router.patch(`/:id/cancel`, authentication(IUserRole.attendee, IUserRole.organizer), BookingController.cancelBooking)
export const BookingRoutes = router;