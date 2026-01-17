// check does session exists in redis if not then then dont allow

import type { NextFunction, Request, Response } from "express"
import { ERROR_CODES } from "../config/errorCode.js"
import { AppError } from "../errors/baseError.js";
import redisCleint from "../db/redis.js";

export async function auth(req: Request, res: Response, next: NextFunction) {
	try {
		const session = req.cookies.sid // sid is name given to cookies sent and recived
		if (!session) {
			throw new AppError("unauthorized request ", ERROR_CODES.UNAUTHORIZED)

		}

		// check from redis
		const existsSession = await redisCleint.get(`session:${session}`)
		if (!existsSession) {
			throw new AppError("token expired ", ERROR_CODES.AUTH_TOKEN_EXPIRED)
		}
		const data = JSON.parse(existsSession)
		//@ts-ignore
		req.data = data // data will have username and uID depends how we store
		next()
	} catch (error) {
		next(error)
	}
}