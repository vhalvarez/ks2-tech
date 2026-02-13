import { describe, it, expect, beforeEach } from "vitest";
import { UpdateHouse } from "../UpdateHouse.js";
import { AppError } from "../../../../utils/AppError.js";
import type { HouseRepository } from "../../../../domain/repositories/HouseRepository.js";
import type { House } from "../../../../domain/entities/House.js";

class MockHouseRepository implements HouseRepository {
  private houses: House[] = [{
    id: "house-1",
    address: "123 Main St",
    price: 100000,
    status: "available",
    sellerId: "seller-1",
    createdAt: new Date(),
    updatedAt: new Date()
  }];

  async create(): Promise<House> { throw new Error("Not implemented"); }
  async findById(id: string): Promise<House | null> {
    return this.houses.find(h => h.id === id) || null;
  }
  async list(): Promise<House[]> { return this.houses; }
  async update(id: string, data: any): Promise<House | null> {
    const house = await this.findById(id);
    if (!house) return null;
    Object.assign(house, data);
    return house;
  }
  async delete(): Promise<boolean> { return true; }
}

describe("UpdateHouse", () => {
  let repository: MockHouseRepository;
  let useCase: UpdateHouse;

  beforeEach(() => {
    repository = new MockHouseRepository();
    useCase = new UpdateHouse(repository);
  });

  it("should update house with valid data", async () => {
    const result = await useCase.execute("house-1", { price: 150000 });

    expect(result?.price).toBe(150000);
  });

  it("should throw error when address is empty string", async () => {
    await expect(
      useCase.execute("house-1", { address: "" })
    ).rejects.toThrow("Address cannot be empty");
  });

  it("should throw error when address is whitespace", async () => {
    await expect(
      useCase.execute("house-1", { address: "   " })
    ).rejects.toThrow("Address cannot be empty");
  });

  it("should throw error when price is zero", async () => {
    await expect(
      useCase.execute("house-1", { price: 0 })
    ).rejects.toThrow("Price must be greater than 0");
  });

  it("should throw error when price is negative", async () => {
    await expect(
      useCase.execute("house-1", { price: -50 })
    ).rejects.toThrow("Price must be greater than 0");
  });

  it("should throw error when house not found", async () => {
    await expect(
      useCase.execute("nonexistent", { price: 150000 })
    ).rejects.toThrow("House not found");
  });

  it("should allow updating status without validation", async () => {
    const result = await useCase.execute("house-1", { status: "sold" });

    expect(result?.status).toBe("sold");
  });
});
