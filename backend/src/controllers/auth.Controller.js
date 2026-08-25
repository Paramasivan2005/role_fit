import bcrypt from "bcryptjs"
import prisma from "../config/prisma.js"
import logger from "../config/logger.js";

export const Signup = async (req, res) => {

    try {
        const { name, email, password, confirmPassword } = req.body;

        // empty check

        if (!name || !email || !password || !confirmPassword) {
            return res.status(400).json({
                message: "Name , email , password and confirm password are required"
            })
        }

        // existingUser check
        const existingUser = await prisma.user.findUnique({
            where: { email },
        })

        if (existingUser) {
            return res.status(409).json({
                message: "Email already registered"
            })
        }
        // password length checkc
        if (password.length < 6) {
            return res.status(400).json({
                message: "Password contains atleast 6 characters"
            })
        }

        // check password === confirm password
        if(password !== confirmPassword) {
            return res.status(400).json({
                message:"The password and confirm password must be same"
            })
        }

        // hashed password
        const saltedRound = 10
        const hashedPassword = await bcrypt.hash(password, saltedRound)

        // create users

        const user = await prisma.user.create({
            data: {
                name,
                email: email.toLowerCase().trim(),
                password: hashedPassword,
                authProvider: "LOCAL",
                isEmailVerified: false,
            },
            select: {
                id: true,
                name: true,
                email: true,
                authProvider: true,
                isEmailVerified: true,
                createdAt: true,
            },
        });

        return res.status(201).json({
            message: "Signup sucessfull",
            user,
        })
    } catch (error) {
        logger.error("Signup Error: ", error)
        return res.status(400).json({
            message: "Something went wrong during Signup"
        })
    }

}