import { Router } from "express";
import { UserController } from "./user.controller";
import { authentication } from "../../middleware/authentication";
import { IUserRole } from "./user.interface";

const router = Router()
router.post(`/create`,
UserController.createUser)
router.get(`/all-users`,
 authentication(IUserRole.ORGANIZER), UserController.getAllUsers  )
export const userRoutes = router
