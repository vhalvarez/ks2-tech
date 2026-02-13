import type { UserRepository } from "../../../domain/repositories/UserRepository.js";
import type { LoginInput } from "../../dtos/auth/LoginDto.js";
import { comparePassword } from "../../../infrastructure/security/password.js";
import { signToken } from "../../../infrastructure/security/jwt.js";
import { AppError } from "../../../utils/AppError.js";

export class LoginUser {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(input: LoginInput) {
    const user = await this.userRepository.findByEmail(input.email);
    if (!user) {
      throw new AppError("Invalid credentials", 401);
    }

    const isValid = await comparePassword(input.password, user.password);
    if (!isValid) {
      throw new AppError("Invalid credentials", 401);
    }

    const token = signToken({ sub: user.id, email: user.email });

    return {
      token,
      user: { id: user.id, name: user.name, email: user.email, isActive: user.isActive }
    };
  }
}
