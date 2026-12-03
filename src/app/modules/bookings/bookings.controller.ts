import { Request, Response } from "express";
import { catchAsync } from "../../utilities/catchAsync";
import { sendResponse } from "../../utilities/sendResponse";
import { BookingService } from "./bookings.service";
import { StatusCodes } from "http-status-codes";


const createBookings = catchAsync(async(req:Request, res:Response) => {
    const result = await BookingService.createBooking(req.user?.id, req.body)
sendResponse(res, {
    success:true,
    statusCode:200,
    message:"Ticket booked successfully",
    data:result
})
})
const getUserBookings = catchAsync(async (req: Request, res: Response) => {
    const data = await BookingService.getUserBookings(req.user?.id);
    sendResponse(res ,{
         success: true,
         statusCode:200,
      message: "Bookings retrieved successfully",
      data:data,
    }) 
})

const cancelBooking = catchAsync(async (req: Request, res: Response) => {

    const data = await BookingService.cancelBooking(req.params.id as string, req.user?.id);

    sendResponse(res ,{
         success: true,
         statusCode:200,
      message: "Bookings cancelled successfully",
      data:data,
    }) 
})
export var BookingController = {
    createBookings, getUserBookings , cancelBooking
}