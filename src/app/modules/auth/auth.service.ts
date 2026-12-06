import { StatusCodes } from "http-status-codes"
import { pool } from "../../config/database"
import AppError from "../../utilities/createError"
import bcrypt from "bcrypt"
import generateToken from "../../utilities/token"
import { IUser } from "../user/user.interface"

const createUser = async (payload: Partial<IUser>) => {
  const { name, email, password, role } = payload;
  const isUserExist = await pool.query(
    `SELECT * FROM users WHERE email = $1`,
    [email]
  );
  if (isUserExist.rowCount !== 0) {
    throw new AppError(
      StatusCodes.BAD_REQUEST,
      "User already exists with this email"
    );
  }
  const passHash = await bcrypt.hash(password as string, 10);
  const user = await pool.query(
    `INSERT INTO users (name, email, password, role)
     VALUES ($1, $2, $3, COALESCE($4, 'attendee'))
     RETURNING id, name, email, role, created_at, updated_at`,
    [name, email, passHash, role]
  );
  return user.rows[0];
};
const login = async (payload: {
    email: string,
    password: string
}) => {

    const isUserExist = await pool.query(`
    SELECT * FROM users WHERE email = $1
    `, [payload.email])
    if (isUserExist.rowCount === 0) {
        throw new AppError(StatusCodes.UNAUTHORIZED,
            'Invalid email or password')
    }
    const user = isUserExist.rows[0];
    const verifyPassword = await bcrypt.compare(
        payload.password,
        user.password)
        if(!verifyPassword) {

            throw new AppError(StatusCodes.UNAUTHORIZED, 'invalid email or password')
        }
const jwt_payload = {
    id:user.id,
    email:user.email,
    role:user.role
}
        const {id, email, name, role} = user;   
        
        return {accessToken:generateToken(jwt_payload, 'access'), refreshToken:generateToken(jwt_payload, 'refresh'), id, email, name, role }
}

export const authService = {
    login, createUser
}