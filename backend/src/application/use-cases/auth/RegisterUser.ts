import type { UserRepository } from "../../../domain/repositories/UserRepository.js";
import type { RegisterInput } from "../../dtos/auth/RegisterDto.js";
import { hashPassword } from "../../../infrastructure/security/password.js";
import { AppError } from "../../../utils/AppError.js";

export class RegisterUser {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(input: RegisterInput) {
    const existing = await this.userRepository.findByEmail(input.email);
    if (existing) {
      throw new AppError("Email already in use", 409);
    }

    const hashed = await hashPassword(input.password);
    const user = await this.userRepository.create({
      name: input.name,
      email: input.email,
      password: hashed,
      isActive: true
    });

    return { id: user.id, name: user.name, email: user.email, isActive: user.isActive };
  }
}
