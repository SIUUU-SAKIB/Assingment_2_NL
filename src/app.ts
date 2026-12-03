import express, { Request, Response } from "express"
import { sendResponse } from "./app/utilities/sendResponse"
import { StatusCodes } from "http-status-codes"
import { userRoutes } from "./app/modules/user/user.routes"
import globalErrorHandler from "./app/utilities/globalErrorHandler"
import {authRoutes } from "./app/modules/auth/auth.routes"
import cookieParser from "cookie-parser"
import { eventRoutes } from "./app/modules/events/events.routes"
import { BookingRoutes } from "./app/modules/bookings/bookings.routes"
const app = express()
app.use(express.json())
app.use(cookieParser())
app.use(`/api/v1/user`, userRoutes)
app.use(`/api/v1/auth`, authRoutes)
app.use(`/api/v1/events`, eventRoutes)
app.use(`/api/v1/bookings`, BookingRoutes)

app.get(`/api/v1`, (req:Request, res:Response) => {
   sendResponse(res, {
statusCode:StatusCodes.OK,
success:true,
message:"Event hive backend running smoothly 😍✅😍✅"
   })
})

app.use(globalErrorHandler)
export default app;