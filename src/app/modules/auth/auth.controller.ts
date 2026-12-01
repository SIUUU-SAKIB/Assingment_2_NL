import { Request, Response } from "express";
import { catchAsync } from "../../utilities/catchAsync";
import { sendResponse } from "../../utilities/sendResponse";
import { StatusCodes } from "http-status-codes";
import { UserService } from "../user/user.service";
import { authService } from "./auth.service";
import setAuthCookie from "../../utilities/setCookie";

const login = catchAsync(async(req:Request, res:Response) => {
    const result = await authService.login(req.body)
 setAuthCookie(res, result.accessToken, result.refreshToken)
    sendResponse(res, {
        success:true,
        statusCode:StatusCodes.OK,
        message:"User logged in successfully",
        data:result
})
console.log(req.user)
})

export const authController = {
    login
}