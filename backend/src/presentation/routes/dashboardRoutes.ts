import { Router } from "express";
import { authMiddleware as authenticate } from "../middlewares/authMiddleware.js";
import { getStats } from "../controllers/DashboardController.js";

export const dashboardRoutes = Router();

dashboardRoutes.get("/stats", authenticate, getStats);
