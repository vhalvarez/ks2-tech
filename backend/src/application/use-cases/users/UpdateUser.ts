import type { UserRepository } from "../../../domain/repositories/UserRepository.js";
import type { UpdateUserInput } from "../../dtos/users/UpdateUserDto.js";
import { AppError } from "../../../utils/AppError.js";
import { hashPassword } from "../../../infrastructure/security/password.js";

export class UpdateUser {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(id: string, input: UpdateUserInput) {
    if (input.email) {
      const existing = await this.userRepository.findByEmail(input.email);
      if (existing && existing.id !== id) {
        throw new AppError("Email already in use", 409);
      }
    }

    const payload = { ...input };
    if (input.password) {
      payload.password = await hashPassword(input.password);
    }

    const updated = await this.userRepository.update(id, payload);
    if (!updated) {
      throw new AppError("User not found", 404);
    }

    return {
      id: updated.id,
      name: updated.name,
      email: updated.email,
      isActive: updated.isActive
    };
  }
}
