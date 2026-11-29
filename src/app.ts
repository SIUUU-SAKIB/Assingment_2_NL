import express, { Request, Response } from "express"
import { sendResponse } from "./app/utilities/sendResponse"
import { StatusCodes } from "http-status-codes"
import { userRoutes } from "./app/modules/user/user.routes"
const app = express()
app.use(express.json())

app.use(`/api/v1/user`, userRoutes)

app.get(`/api/v1`, (req:Request, res:Response) => {
   sendResponse(res, {
statusCode:StatusCodes.OK,
success:true,
message:"Event hive backend running smoothly 😍✅😍✅"
   })
})
export default app;