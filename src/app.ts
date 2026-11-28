import express, { Request, Response } from "express"
import { sendResponse } from "./app/utilities/sendResponse"
import { StatusCodes } from "http-status-codes"
const app = express()
app.use(express.json())

app.get(`/api/v1`, (req:Request, res:Response) => {
   sendResponse(res, {
statusCode:StatusCodes.OK,
success:true,
message:"Event hive backend running smoothly 😍✅😍✅"
   })
})
export default app;