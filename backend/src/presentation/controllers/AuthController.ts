import type { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler.js";
import type { RegisterUser } from "../../application/use-cases/auth/RegisterUser.js";
import type { LoginUser } from "../../application/use-cases/auth/LoginUser.js";

export class AuthController {
  constructor(
    private readonly registerUser: RegisterUser,
    private readonly loginUser: LoginUser
  ) {}

  register = asyncHandler(async (req: Request, res: Response) => {
    const result = await this.registerUser.execute(req.body);
    res.status(201).json(result);
  });

  login = asyncHandler(async (req: Request, res: Response) => {
    const result = await this.loginUser.execute(req.body);
    res.status(200).json(result);
  });
}
