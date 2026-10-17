import { auth } from "../config/auth.js";

const requireAuth = async (req, res, next) => {
  try {
    const headers = new Headers();

    if (req.headers.cookie) {
      headers.set("cookie", req.headers.cookie);
    }

    if (req.headers.authorization) {
      headers.set("authorization", req.headers.authorization);
    }

    const session = await auth.api.getSession({ headers });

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
