import mongoose from "mongoose";

export async function connectDb() {
	try {
		const db = await mongoose.connect(process.env.MONGO_URI as string)
		console.log("db conttected ")
	} catch (error) {
		console.log(error)
		throw error
	}
}