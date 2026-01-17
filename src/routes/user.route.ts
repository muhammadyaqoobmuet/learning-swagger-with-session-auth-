import { Router } from "express"
import { createUser, getUser, loginUser, logoutUser } from "../controllers/user.controller.js"
import { auth } from "../middleware/auth.js"

export const userRoutes = Router()

/**
 * @swagger
 * /auth/signup:
 *   post:
 *     summary: Create new user account
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       201:
 *         description: User created successfully
 *       400:
 *         description: Invalid input
 */
userRoutes.route('/signup').post(createUser)

/**
 * @swagger
 * /auth/signin:
 *   post:
 *     summary: Login user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Invalid credentials
 */
userRoutes.route('/signin').post(loginUser)

/**
 * @swagger
 * /auth/logout:
 *   get:
 *     summary: Logout user
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Logged out successfully
 *       401:
 *         description: Not authenticated
 */
userRoutes.route('/logout').get(auth, logoutUser)

/**
 * @swagger
 * /auth/me:
 *   get:
 *     summary: Get current user profile
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: User profile retrieved
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                 username:
 *                   type: string
 *       401:
 *         description: Not authenticated
 */
userRoutes.route('/me').get(auth, getUser)