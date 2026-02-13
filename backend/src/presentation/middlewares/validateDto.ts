import type { Request, Response, NextFunction } from "express";
import type { ZodSchema } from "zod";
import { AppError } from "../../utils/AppError.js";

export const validateDto = (schema: ZodSchema) => (req: Request, _res: Response, next: NextFunction) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    const message = result.error.issues.map((issue) => issue.message).join(", ");
    return next(new AppError(message, 400));
  }
  req.body = result.data;
  return next();
};
