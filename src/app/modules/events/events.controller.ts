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

const getEventById = catchAsync(async(req:Request, res:Response) => {
    const result = await EventService.getSingleEvent(req.params.id as string, req.user?.id);
    sendResponse(res, {
        success:true,
        statusCode:StatusCodes.OK,
        message:"Event retrived successfully ✅",
        data:result
    })

})

const updateEvent = catchAsync(async(req:Request, res:Response) => {
    const result = await EventService.updateEvent(req.params.id as string, req.body, req.user?.id);
    sendResponse(res, {
        success:true,
        statusCode:StatusCodes.OK,
        message:"Event updated successfully ✅",
        data:result
    })

})
const deleteEvent = catchAsync(async(req:Request, res:Response) => {
    await EventService.deleteEvent(req.params.id as string, req.user?.id)
    sendResponse(res, {
        success:true,
        statusCode:StatusCodes.OK,
        message:"Event deleted successfully ✅",
        data:null
    })
})

const getAllEvent = catchAsync(async(req:Request, res:Response) => {
    const {search} = req.query;
    const result = await EventService.getAllEvent(search as string | undefined)
    console.log(result)
    sendResponse(res, {
        success:true,
        statusCode:StatusCodes.OK,
        message:"Events retrived successfully ✅",
        data:result
    })
})
export const EventController = {
    createEvent, getEventById, updateEvent, deleteEvent, getAllEvent
}