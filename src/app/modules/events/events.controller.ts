import { Response, Request } from "express";
import { catchAsync } from "../../utilities/catchAsync";
import { sendResponse } from "../../utilities/sendResponse";
import { StatusCodes } from "http-status-codes";
import { EventService } from "./events.service";

const createEvent = catchAsync(async(req:Request, res:Response) => {
    const result = await EventService.createEvent(req.body, req.user?.id);
    sendResponse(res, {
        success:true,
        statusCode:StatusCodes.OK,
        message:"Event created successfully ✅",
        data:result
    })

})

export const EventController = {
    createEvent
}