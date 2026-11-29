import { StatusCodes } from "http-status-codes";
import { pool } from "../../config/database";
import AppError from "../../utilities/createError";
import { IUser } from "./user.interface";

const createUser = async(payload:Partial<IUser>) => {
    const isUserExist = await pool.query(`
        SELECT * FROM users WHERE email=$1`
        ,[payload.email])
        if(isUserExist.rowCount === 0) {
         throw new AppError(StatusCodes.BAD_REQUEST, 'user already exist with this email')
        }
}

export const UserService = {
    createUser
}