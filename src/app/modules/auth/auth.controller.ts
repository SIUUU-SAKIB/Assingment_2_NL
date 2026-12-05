import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../utilities/catchAsync";
import { sendResponse } from "../../utilities/sendResponse";
import { StatusCodes } from "http-status-codes";
import { authService } from "./auth.service";
import setAuthCookie from "../../utilities/setCookie";
import AppError from "../../utilities/createError";
import { envVars } from "../../config/genEnv";
import jwt, { JwtPayload } from "jsonwebtoken";
import { pool } from "../../config/database";
import generateToken from "../../utilities/token";

const createUser = catchAsync(async(req:Request, res:Response) => {
    const payload = req.body;
         const result =await authService.createUser(payload);
        sendResponse(res, {
            statusCode:StatusCodes.OK,
            success:true,
            message:"User registered succssfully",
            data:result
        })
})
const login = catchAsync(async(req:Request, res:Response) => {
    const {refreshToken, accessToken, ...rest} = await authService.login(req.body)
 setAuthCookie(res, accessToken, refreshToken)
    sendResponse(res, {
        success:true,
        statusCode:StatusCodes.OK,
        message:"User logged in successfully",
        data:{token:accessToken, user:rest}
})
})

const refreshToken = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const refreshToken = req.cookies?.refreshToken;
    if (!refreshToken) {
      throw new AppError(
        StatusCodes.UNAUTHORIZED,
        "Refresh token required"
      );
    }

    const decoded = jwt.verify(
      refreshToken,
      envVars.REFRESH_TOKEN_SECRET
    ) as JwtPayload;

    const result = await pool.query(
      `SELECT id, name, email, role FROM users WHERE id = $1`,
      [decoded.id]
    );

    if (result.rowCount === 0) {
      throw new AppError(
        StatusCodes.UNAUTHORIZED,
        "User not found"
      );
    }

    const user = result.rows[0];

    const newAccessToken = generateToken(user, "access");
    const newRefreshToken = generateToken(user, "refresh");

    setAuthCookie(res, newAccessToken, newRefreshToken);

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Token refreshed successfully",
    });

  } catch (error) {
 next(error);
  }
};

export const authController = {
    login,
    refreshToken,
    createUser
}