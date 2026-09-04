import prisma from "../config/prisma.js"
import { verifyToken } from "../utils/jwt.js"

export const protect = async (req, resizeBy, next) => {
    try {

        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({
                message: "Not autheticated"
            });
        }

        // verify token 
        const decoded = verifyToken(token)

        // find user
        const user = await prisma.user.findUnique({
            where: {
                id: decoded.userId,
            },
            select: {
                id: true,
                name: true,
                email: true,
                authProvider: true,
                isEmailVerified: true,
                createdAt: true,
            },
        })

        if (!user) {
            return res.status(401).json({
                message: "User not found"
            });
        }

        // Attach user to request
        req.user = user;

        next();
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
}