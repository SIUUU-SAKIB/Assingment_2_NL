import { StatusCodes } from "http-status-codes";
import { pool } from "../../config/database";
import AppError from "../../utilities/createError";
import { IUser } from "./user.interface";
import bcrypt from "bcrypt"

const getAllUsers = async() => {
const result =  await pool.query(`
    SELECT * FROM users
    `)
    
return {
  total:result.rowCount,
  data:result.rows
}
}
export const UserService = {
      getAllUsers
}