import type { Request, Response } from "express";
import { Container } from "../../infrastructure/di/Container.js";
import { asyncHandler } from "../../utils/asyncHandler.js";

const getDashboardStats = Container.getGetDashboardStats();

export const getStats = asyncHandler(async (_req: Request, res: Response) => {
  const stats = await getDashboardStats.execute();
  res.json(stats);
});
