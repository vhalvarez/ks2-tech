import type { HouseRepository } from "../../../domain/repositories/HouseRepository.js";
import type { UserRepository } from "../../../domain/repositories/UserRepository.js";
import type { CreateHouseInput } from "../../dtos/houses/CreateHouseDto.js";
import { AppError } from "../../../utils/AppError.js";

const MIN_PRICE = 0;

export class CreateHouse {
  constructor(
    private readonly houseRepository: HouseRepository,
    private readonly userRepository: UserRepository
  ) {}

  async execute(input: CreateHouseInput) {
    if (!input.address?.trim()) {
      throw new AppError("Address is required", 400);
    }

    if (input.price <= MIN_PRICE) {
      throw new AppError("Price must be greater than 0", 400);
    }

    if (!input.sellerId?.trim()) {
      throw new AppError("Seller ID is required", 400);
    }

    const seller = await this.userRepository.findById(input.sellerId);
    if (!seller) {
      throw new AppError("Seller not found", 404);
    }

    if (!seller.isActive) {
      throw new AppError("Seller is inactive", 400);
    }

    const house = await this.houseRepository.create(input);
    return house;
  }
}
