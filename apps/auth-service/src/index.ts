// import required lib
import cors from "cors";
import express, {
  type Request,
  type Response,
  type NextFunction,
} from "express";
import helmet from "helmet";
import cookieParser from "cookie-parser";

// import implimented function as required
import config from "./config/index.js";
import logger from "./config/logger.js";
import corsMiddleware from "./middleware/cors.middleware.js";
import requestLogger from "./middleware/req.middleware.js";
import errorHandler from "./middleware/error.middleware.js";

const app = express();

app.use(helmet());
app.use(corsMiddleware);
app.use(requestLogger);
app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("Hello from index.js of user-service");
});

app.get("/health", (req, res) => {
  res.status(200).json({
    message: "ok",
  });
});

app.use(errorHandler);

const startServer = async () => {
  try {
    const server = app.listen(config.PORT, () => {
      logger.info(
        `${config.SERVICE_NAME} is running on http://localhost:${config.PORT}`,
      );
    });
  } catch (error) {
    logger.error("Failed to Start Server", error);
    process.exit(1);
  }
};
startServer();
