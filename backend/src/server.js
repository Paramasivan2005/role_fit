import express from "express"
import { PORT } from "./config/env.js"
import "./config/db.js"
import logger from "./config/logger.js"
import authRoute from "./routes/auth.Route.js"
import cors from "cors";

const app = express()

app.use(cors())
app.use(express.json())

app.use("/", authRoute)

app.listen(PORT, ()=> {
    logger.info(`server is running on localhost:${PORT}`);
    
})