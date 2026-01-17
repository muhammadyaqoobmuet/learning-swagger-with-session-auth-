import type { NextFunction, Request, Response } from "express";
import { AppError } from "../errors/baseError.js";
import { ERROR_CODES } from "../config/errorCode.js";
import { User } from "../models/User.js";
import redisCleint from "../db/redis.js";
import { successCodes } from "../config/successCode.js";

// create user
export async function createUser(req: Request, res: Response, next: NextFunction) {
	try {
		// get username and password from
		// this is mainly focused on learning session based auth and swagger docs
		const { username, password } = req.body
		if (!username || !password) {
			throw new AppError("invalid input username and passwrod is required", ERROR_CODES.BAD_REQUEST)
		}

		const user = await User.create({
			username,
			password
		})

		// now user is created create a session

		const sessionId = crypto.randomUUID()
		console.log(sessionId)

		// storing token on client side
		await redisCleint.set(`session:${sessionId}`, JSON.stringify(
			{
				userId: user?._id,
				username,
			}
		), "EX", 24 * 60 * 60)



		// send back sessioId
		res.cookie('sid', sessionId, {
			httpOnly: true,
			sameSite: "lax",
			maxAge: 1000 * 60 * 60 * 24
		})

		res.status(successCodes.CREATED).json({
			sucess: true,
			messsage: "user created"
		})

	} catch (error) {
		next(error)
	}
}



// login user

export async function loginUser(req: Request, res: Response, next: NextFunction) {
	try {
		// get username and password from
		// this is mainly focused on learning session based auth and swagger docs
		const { username, password } = req.body
		if (!username || !password) {
			throw new AppError("invalid input username and passwrod is required", ERROR_CODES.BAD_REQUEST)
		}

		const user = await User.findOne({
			username,
		})
		if (!user) {
			throw new AppError("user does not exists", ERROR_CODES.BAD_REQUEST)
		}
		// user exists compare password
		const doesExists = await user.comparePassword(password)
		if (!doesExists) {
			throw new AppError("invalid credetials", ERROR_CODES.BAD_REQUEST)
		}

		const sessionId = crypto.randomUUID()
		console.log(sessionId)

		// storing token on client side
		await redisCleint.set(`session:${sessionId}`, JSON.stringify(
			{
				userId: user?._id,
				username,
			}
		), "EX", 24 * 60 * 60)



		// send back sessioId
		res.cookie('sid', sessionId, {
			httpOnly: true,
			secure: true,
			sameSite: "lax",
			maxAge: 1000 * 60 * 60 * 24
		})
		// send back sessioId
		res.status(successCodes.OK).json({
			sucess: true,
			messsage: "user logined"
		})

	} catch (error) {
		next(error)
	}
}

// logout user

export async function logoutUser(req: Request, res: Response, next: NextFunction) {
	try {
		// login user will logout we assume it is authenticated
		const sessionId = req.cookies.sid
		// @ts-ignore
		if (sessionId) {
			await redisCleint.del(`session:${sessionId}`);
		}

		res.clearCookie('sid')
		res.status(successCodes.OK).json({ message: "logged out" });

	} catch (error) {
		next(error)
	}
}



// profileUser -> get name etc

export async function getUser(req: Request, res: Response, next: NextFunction) {
	try {
		// @ts-ignore
		const username = req.data.username
		if (!username) {
			throw new AppError(" invalid usernmae", ERROR_CODES.BAD_GATEWAY)
		}
		const user = await User.findOne({
			username
		})

		if (!user) {
			throw new AppError(" cant find nigga", ERROR_CODES.BAD_GATEWAY)
		}
		res.status(successCodes.OK).json({
			name: user.username
		})
	} catch (error) {
		next(error)
	}
}