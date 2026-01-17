import express from "express"
import cookieParser from 'cookie-parser'
import { userRoutes } from "./routes/user.route.js"
import { globalErrorHandler } from "./middleware/errorHandler.js"
import { connectDb } from "./db/mongo.js"
import dotenv from "dotenv"
dotenv.config()
const app = express()
app.use(express.json())
app.use(cookieParser())
app.use('/auth', userRoutes)
connectDb()
app.use(globalErrorHandler)
app.listen((3000), () => {
	console.log("im runing dude")
})