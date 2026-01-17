import { Redis } from "ioredis"

const redisCleint = new Redis()
redisCleint.on("connecting", () => {
	console.log("connecting to redis .....")
})
redisCleint.on("connect", () => {
	console.log("connected to redis")
})
redisCleint.on("error", (error) => {
	console.log(error)
})
redisCleint.on("close", () => {
	console.log("connection closed")
})
export default redisCleint;