import {Request, Response} from "express"
import { sendResponse } from "../../utilities/sendResponse";
import { StatusCodes } from "http-status-codes";
import { UserService } from "./user.service";
import { catchAsync } from "../../utilities/catchAsync";


const getAllUsers = catchAsync(async(req:Request, res:Response) => {
    const result = await UserService.getAllUsers()
    sendResponse(res, {
        success:true,
        statusCode:StatusCodes.OK,
        message:"All users fetched",
        data:result.data,
        meta:{
            total:result.total ?? 0,      
        }
    })
    return result
})

export const UserController = {
    getAllUsers
}