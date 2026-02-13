import { Router } from "express";
import { AuthController } from "../controllers/AuthController.js";
import { Container } from "../../infrastructure/di/Container.js";
import { validateDto } from "../middlewares/validateDto.js";
import { RegisterDto } from "../../application/dtos/auth/RegisterDto.js";
import { LoginDto } from "../../application/dtos/auth/LoginDto.js";
import { authLimiter } from "../middlewares/rateLimiters.js";

const router = Router();

const controller = new AuthController(
  Container.getRegisterUser(),
  Container.getLoginUser()
);

router.post("/register", authLimiter, validateDto(RegisterDto), controller.register);
router.post("/login", authLimiter, validateDto(LoginDto), controller.login);

export { router as authRoutes };
