import logger from "../config/logger.js";
import { signupUser, loginUser } from "../services/auth.service.js";
import { generateToken } from "../utils/jwt.js"

// ----SIGNUP----
export const Signup = async (req, res) => {

    try {

        const {
            name,
            email,
            password,
            confirmPassword
        } = req.body;

        // Empty check
        if (!name || !email || !password || !confirmPassword) {
            return res.status(400).json({
                message:
                    "Name, email, password and confirm password are required"
            });
        }

        // Password length check
        if (password.length < 6) {
            return res.status(400).json({
                message:
                    "Password must contain at least 6 characters"
            });
        }

        // Confirm password check
        if (password !== confirmPassword) {
            return res.status(400).json({
                message:
                    "The password and confirm password must be the same"
            });
        }

        // Call service
        const user = await signupUser({
            name: name.trim(),
            email,
            password,
        });

        return res.status(201).json({
            message: "Signup successful",
            user,
        });

    } catch (error) {

        logger.error("Signup Error:", error);

        return res.status(error.statusCode || 500).json({
            message:
                error.statusCode
                    ? error.message
                    : "Something went wrong during signup",
        });
    }
};

// ------LOGIN-----
export const Login = async (req, res) => {
    try {

        const { email, password } = req.body;

        // empty check
        if (!email || !password) {
            return res.status(400).json({
                message: "Email and Password are required"
            });
        }

        // login service
        const user = await loginUser({
            email,
            password,
        });

        // generate jwt
        const token = generateToken(user.id)

        // store in cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite:
                process.env.NODE_ENV === "production"
                    ? "none"
                    : "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        return res.status(200).json({
            message: "Login successfull",
            user,
        })
    } catch (error) {
        logger.error("Login error :",error);

        return res.status(500).json({
            message: "something went wrong during login"
        });
    }
};

export const GetMe = async (req, res) => {

    return res.status(200).json({
        user: req.user,
    });
};

export const Logout = async (req, res) => {

    res.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite:
            process.env.NODE_ENV === "production"
                ? "none"
                : "lax",
    });

    return res.status(200).json({
        message: "Logout successful"
    });
};