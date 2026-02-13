import type { HouseRepository } from "../../../domain/repositories/HouseRepository.js";
import { AppError } from "../../../utils/AppError.js";

export class GetHouse {
  constructor(private readonly houseRepository: HouseRepository) {}

  async execute(id: string) {
    const house = await this.houseRepository.findById(id);
    if (!house) {
      throw new AppError("House not found", 404);
    }
    return house;
  }
}
