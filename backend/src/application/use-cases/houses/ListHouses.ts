import type { HouseRepository } from "../../../domain/repositories/HouseRepository.js";
import type { HouseStatus } from "../../../domain/entities/House.js";

export class ListHouses {
  constructor(private readonly houseRepository: HouseRepository) {}

  async execute(status?: HouseStatus) {
    return this.houseRepository.list(status);
  }
}
