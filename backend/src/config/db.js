import { Pool, Result } from "pg"
import { DATABASE_URL } from "./env.js"
import logger from "./logger.js";

const pool = new Pool({
    connectionString: DATABASE_URL,
});

export const connectDB = async () => {
    try {
        await pool.query("SELECT NOW()")
        logger.info("neon database connected")
    } catch (error) {
        logger.error("database connection failed:", error.message)
        process.exit(1)
    }
}

await connectDB();
export default pool;