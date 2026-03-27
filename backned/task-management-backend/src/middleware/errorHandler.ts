import { Request, Response, NextFunction } from "express";
import { AppError } from "@/utils/errors";
import { logger } from "@/utils/logger";
import { config } from "@/config/environment";

export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  logger.error("Error caught by middleware:", {
    message: error.message,
    stack: error.stack,
    url: req.url,
    method: req.method,
  });

  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      success: false,
      error: {
        message: error.message,
        code: error.code,
        ...(config.isDevelopment && { stack: error.stack }),
      },
    });
  }

  // Default error response
  return res.status(500).json({
    success: false,
    error: {
      message: config.isDevelopment ? error.message : "Internal server error",
      code: "INTERNAL_SERVER_ERROR",
      ...(config.isDevelopment && { stack: error.stack }),
    },
  });
};
