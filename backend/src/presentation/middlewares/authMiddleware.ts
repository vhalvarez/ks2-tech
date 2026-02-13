import type { Request, Response, NextFunction } from "express";
import { verifyToken } from "../../infrastructure/security/jwt.js";
import { AppError } from "../../utils/AppError.js";

export const authMiddleware = (req: Request, _res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return next(new AppError("Missing authorization header", 401));
  }

  const [scheme, token] = authHeader.split(" ");
  if (scheme !== "Bearer" || !token) {
    return next(new AppError("Invalid authorization format", 401));
  }

  try {
    const payload = verifyToken(token);
    req.user = payload;
    return next();
  } catch {
    return next(new AppError("Invalid or expired token", 401));
  }
};
