import type { HouseRepository } from "../../../domain/repositories/HouseRepository.js";
import { AppError } from "../../../utils/AppError.js";

export class DeleteHouse {
  constructor(private readonly houseRepository: HouseRepository) {}

  async execute(id: string) {
    const deleted = await this.houseRepository.delete(id);
    if (!deleted) {
      throw new AppError("House not found", 404);
    }
    return { success: true };
  }
}
