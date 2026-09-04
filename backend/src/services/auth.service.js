import bcrypt from "bcryptjs";
import prisma from "../config/prisma.js";


// ------SIGNUP------

export const signupUser = async ({name,email,password}) => {

    // Normalize email
    const normalizedEmail = email.toLowerCase().trim();

    // Check existing user
    const existingUser = await prisma.user.findUnique({
        where: {
            email: normalizedEmail,
        },
    });

    if (existingUser) {
        const error = new Error("Email already registered");
        error.statusCode = 409;
        throw error;
    }

    // Hash password
    const saltRounds = 10;

    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create user
    const user = await prisma.user.create({
        data: {
            name,
            email: normalizedEmail,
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

    return user;
};

// ------LOGIN-------

export const loginUser = async ({email, password}) => {

    const normalizedEmail = email.toLowerCase().trim();

    // find user
    const user = await prisma.user.findUnique({
        where: {
            email: normalizedEmail,
        },
    });

    if(!user) {
        const error = new Error("Invalid email or password");
        error.statusCode = 401;
        throw error;
    }

    // password check
    const isPassword = await bcrypt.compare(password, user.password)

    if(!isPassword) {
        const error = new Error("invalid username or password")
        error.statusCode = 401;
        throw error;
    }

    return{
        id: user.id,
        name: user.name,
        email: user.email,
        authProvider: user.authProvider,
        isEmailVerified: user.isEmailVerified,
        createdAt: user.createdAt,
    };
};