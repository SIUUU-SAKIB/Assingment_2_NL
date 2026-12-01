import { JwtPayload } from "jsonwebtoken"
import { IUserRole } from "../modules/user/user.interface"

declare global {
    namespace Express {
        interface Request {
            user?:JwtPayload
        }
    }
}