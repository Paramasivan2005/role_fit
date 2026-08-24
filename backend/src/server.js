import express from "express"
import { PORT } from "./config/env.js"
import "./config/db.js"
import logger from "./config/logger.js"

const app = express()

app.use(express.json())

app.get("/", (req, res) => {
    res.send("role fit is runninng") 
})

app.listen(PORT, ()=> {
    logger.info(`server is running on localhost:${PORT}`);
    
})