import {Request, Response} from "express"
import { sendResponse } from "../../utilities/sendResponse";
import { StatusCodes } from "http-status-codes";
import { UserService } from "./user.service";
const createUser = async(req:Request, res:Response) => {
    const payload = req.body;
    console.log(payload)
    try{
         const result =await UserService.createUser(payload);
        sendResponse(res, {
            statusCode:StatusCodes.OK,
            success:true,
            message:"User created succssfully",
            data:result
        })
    }catch(error) {
        sendResponse(res, {
            statusCode: StatusCodes.BAD_REQUEST,
            success:false,
            message:"Failed to create user",
            data:error
        })
    }
}
console.log(123)
export const UserController = {
    createUser
}