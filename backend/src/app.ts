import express from "express";
import cors from "cors";
import helmet from "helmet";
import { defaultLimiter } from "./presentation/middlewares/rateLimiters.js";
import { authRoutes } from "./presentation/routes/authRoutes.js";
import { userRoutes } from "./presentation/routes/userRoutes.js";
import { houseRoutes } from "./presentation/routes/houseRoutes.js";
import { dashboardRoutes } from "./presentation/routes/dashboardRoutes.js";
import { errorHandler } from "./presentation/middlewares/errorHandler.js";

export const app = express();

app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(defaultLimiter);

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/houses", houseRoutes);
app.use("/dashboard", dashboardRoutes);

app.use(errorHandler);
