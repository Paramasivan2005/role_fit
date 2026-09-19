import dotenv from "dotenv"

dotenv.config()
// port 
export const PORT = process.env.PORT || 5000
// db config
export const DATABASE_URL = process.env.DATABASE_URL
// node env logger config
export const NODE_ENV = process.env.NODE_ENV
// redis config
export const REDIS_URL = process.env.REDIS_URL;
// resend api
export const RESEND_API = process.env.RESEND_API_KEY
// resend email from address

