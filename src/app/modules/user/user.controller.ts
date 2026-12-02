import {Request, Response} from "express"
import { sendResponse } from "../../utilities/sendResponse";
import { StatusCodes } from "http-status-codes";
import { UserService } from "./user.service";
import { catchAsync } from "../../utilities/catchAsync";
const createUser = catchAsync(async(req:Request, res:Response) => {
    const payload = req.body;
         const result =await UserService.createUser(payload);
        sendResponse(res, {
            statusCode:StatusCodes.OK,
            success:true,
            message:"User created succssfully",
            data:result
        })
})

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
})

export const UserController = {
    createUser,
    getAllUsers
}