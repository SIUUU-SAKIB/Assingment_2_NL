import dotenv from "dotenv"
import AppError from "../utilities/createError"
import { StatusCodes } from "http-status-codes"
dotenv.config()
const getEnv = (key: string, defaultValue?: string) => {
    const value = process.env[key] ?? defaultValue
    if (value === undefined) {
        throw new AppError(StatusCodes.NOT_FOUND, "No enviroment variable found")
    } else {
        return value
    }
}

export const envVars = {
    PORT : getEnv("PORT"),
    DATABASE_URL:getEnv('DATABASE_URL')
}