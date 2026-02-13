import type { UserRepository } from "../../../domain/repositories/UserRepository.js";
import { AppError } from "../../../utils/AppError.js";

export class DeleteUser {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(id: string, currentUserId?: string) {
    // Validar que el usuario no intente eliminarse a sí mismo
    if (currentUserId && id === currentUserId) {
      throw new AppError("You cannot delete your own account while logged in", 403);
    }

    const deleted = await this.userRepository.delete(id);
    if (!deleted) {
      throw new AppError("User not found", 404);
    }
    return { success: true };
  }
}
