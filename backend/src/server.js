import app from "./app.js";

import { PORT } from "./config/env.js";
import { connectRedis } from "./config/redis.js";
import logger from "./config/logger.js";

const startServer = async () => {
  try {
    await connectRedis();

    app.listen(PORT, () => {
      logger.info(`server is running on port ${PORT}`);
    });
  } catch (error) {
    logger.error("server startup error: ", error);
    process.exit(1);
  }
};

startServer();
