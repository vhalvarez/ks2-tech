import type { Request, Response, NextFunction } from "express";
import { AppError } from "../../utils/AppError.js";

export const errorHandler = (err: Error, _req: Request, res: Response, _next: NextFunction) => {
  const status = err instanceof AppError ? err.statusCode : 500;
  const message = err.message || "Internal server error";

  res.status(status).json({ message });
};
