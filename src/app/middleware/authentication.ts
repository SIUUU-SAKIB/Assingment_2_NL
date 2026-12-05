
import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { envVars } from "../config/genEnv";
import { pool } from "../config/database";
import AppError from "../utilities/createError";
import { StatusCodes } from "http-status-codes";
const extractToken = (req: Request): string | undefined => {
  const header = req.headers.authorization;

  if (header) {
    const parts = header.trim().split(" ");
    return parts.length === 2 && parts[0].toLowerCase() === "bearer"
      ? parts[1]
      : parts.length === 1
      ? parts[0]
      : undefined;
  }

  return req.cookies?.accessToken;
};
export const authentication = (...roles: string[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {

    try {
      const token =extractToken(req)

      if (!token) {
        throw new AppError(
          StatusCodes.UNAUTHORIZED,
          "Access token required"
        );
      }

      const verifiedToken = jwt.verify(
        token,
        envVars.ACCESS_TOKEN_SECRET
      ) as JwtPayload;
      const user = await pool.query(
        `SELECT id, email, role FROM users WHERE id = $1`,
        [verifiedToken.id]
      );

      if (user.rowCount === 0) {
        throw new AppError(
          StatusCodes.UNAUTHORIZED,
          "User not found"
        );
      }

      if (roles.length && !roles.includes(user.rows[0].role)) {
        throw new AppError(
          StatusCodes.FORBIDDEN,
          "You don't have permission"
        );
      }

      req.user = {
        id: user.rows[0].id,
        email: user.rows[0].email,
        role: user.rows[0].role
      };
      next();

    } catch (error) {
      next(error);
    }
  };
};
