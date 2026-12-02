import { StatusCodes } from "http-status-codes";
import { pool } from "../../config/database";
import AppError from "../../utilities/createError";
import { IUser } from "./user.interface";
import bcrypt from "bcrypt"
const createUser = async (payload: Partial<IUser>) => {
  const { name, email, password, role } = payload;
console.log(email)
  const isUserExist = await pool.query(
    `SELECT * FROM users WHERE email = $1`,
    [email]
  );
console.log(isUserExist)
  if (isUserExist.rowCount !== 0) {
    throw new AppError(
      StatusCodes.BAD_REQUEST,
      "User already exists with this email"
    );
  }
  const passHash = await bcrypt.hash(password as string, 10);

  const user = await pool.query(
    `INSERT INTO users (name, email, password, role)
     VALUES ($1, $2, $3, COALESCE($4, 'ATTENDEE'))
     RETURNING name, email, role, created_at, updated_at`,
    [name, email, passHash, role]
  );

  return user.rows[0];
};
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
     createUser, getAllUsers
}