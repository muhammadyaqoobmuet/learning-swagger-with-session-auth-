import swaggerJsdoc from "swagger-jsdoc"
import swaggerUi from "swagger-ui-express"

const options = {
	definition: {
		openapi: "3.0.0",
		info: {
			title: "Server Side Session + Redis Apis",
			version: "1.0.0",
			description: "Api documentation for session based authentication using redis"
		},
		servers: [
			{
				url: "http://localhost:3000",
				description: "Development"
			}
		],
		components: {
			securitySchemes: {
				cookieAuth: {
					type: "apiKey",
					in: "cookie",
					name: "connect.sid"
				}
			}
		}
	},
	apis: ["./src/routes/*.ts", "./routes/*.js"]
}

const specs = swaggerJsdoc(options)

export const swaggerSetup = (app: any) => {
	app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs))
}