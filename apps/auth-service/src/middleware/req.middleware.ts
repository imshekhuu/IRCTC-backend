import logger from "../config/logger.js";
import express from "express";

const reqLogger = (
  req: express.Request,
  res: express.Response,
  next: express.NextFunction,
) => {
  logger.debug(`[${req.method}] ${req.originalUrl}`);
  const start = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - start;
    logger.info(
      `[${req.method}] ${req.originalUrl} - status: ${res.statusCode} - ${duration}ms`,
    );
  });

  next();
};

export default reqLogger;
