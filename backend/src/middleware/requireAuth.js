import { auth } from "../config/auth.js";
import { fromNodeHeaders } from "better-auth/node";

const requireAuth = async (req, res, next) => {
  try {
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });

    if (!session?.user?.id) {
      return res.status(401).json({
        success: false,
        message: "Please log in to save your resume.",
      });
    }

    req.user = session.user;
    next();
  } catch (error) {
    console.error("Authentication error:", error);

    return res.status(401).json({
      success: false,
      message: "Unable to verify your session. Please log in again.",
    });
  }
};

export default requireAuth;