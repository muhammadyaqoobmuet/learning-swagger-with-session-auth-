import type { Request, Response, NextFunction } from "express";
import type { AppError } from "../errors/baseError.js";
import { ERROR_CODES } from "../config/errorCode.js";

export async function globalErrorHandler(error: AppError, req: Request, res: Response, next: NextFunction) {
	// get values or set defualt
	const statusCode = error.statusCode || ERROR_CODES.INTERNAL_SERVER_ERROR
	const message = error.message || "Something goes wrong with server"
	const status = error.status || "fail"

	res.status(statusCode).json({
		success: false,
		message,
		status,
		...(process.env.NODE_ENV === 'development' && { stack: error.stack })
	})

}