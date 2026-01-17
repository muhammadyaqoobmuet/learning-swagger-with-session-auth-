import { Router } from "express"
import { createUser, getUser, loginUser, logoutUser } from "../controllers/user.controller.js"
import { auth } from "../middleware/auth.js"


export const userRoutes = Router()

userRoutes.route('/signup').post(createUser)
userRoutes.route('/signin').post(loginUser)
userRoutes.route('/logout').get(auth, logoutUser)
userRoutes.route('/me').get(auth, getUser)

