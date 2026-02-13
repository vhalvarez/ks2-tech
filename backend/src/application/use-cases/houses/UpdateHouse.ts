import type { HouseRepository } from "../../../domain/repositories/HouseRepository.js";
import type { UpdateHouseInput } from "../../dtos/houses/UpdateHouseDto.js";
import { AppError } from "../../../utils/AppError.js";

const MIN_PRICE = 0;

export class UpdateHouse {
  constructor(private readonly houseRepository: HouseRepository) {}

  async execute(id: string, input: UpdateHouseInput) {
    if (input.address !== undefined && !input.address.trim()) {
      throw new AppError("Address cannot be empty", 400);
    }

    if (input.price !== undefined && input.price <= MIN_PRICE) {
      throw new AppError("Price must be greater than 0", 400);
    }

    const updated = await this.houseRepository.update(id, input);
    if (!updated) {
      throw new AppError("House not found", 404);
    }
    return updated;
  }
}
