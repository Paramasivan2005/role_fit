import { createClient } from "redis";
import logger from "./logger.js";
import { REDIS_URL } from "./env.js";

const redis = createClient({
  url: REDIS_URL,
});

redis.on("error", (error) => {
  logger.error("Redis Client Error:", error);
});

redis.on("connect", () => {
  logger.info("Redis connecting...");
});

redis.on("ready", () => {
  logger.info("Redis connected successfully");
});

export const connectRedis = async () => {
  if (!redis.isOpen) {
    await redis.connect();
  }
};

export default redis;