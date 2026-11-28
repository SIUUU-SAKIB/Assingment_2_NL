import {Pool} from "pg";
import { envVars } from "./genEnv";
import AppError from "../utilities/createError";
import { StatusCodes } from "http-status-codes";

const connectionString = envVars.DATABASE_URL;
if(!connectionString) {
    throw new AppError(StatusCodes.NOT_FOUND, "DTABASE_URL is not set yet")
}
export const pool = new Pool({connectionString})