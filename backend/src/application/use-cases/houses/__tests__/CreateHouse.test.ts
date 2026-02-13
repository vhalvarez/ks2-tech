import { describe, it, expect, beforeEach } from "vitest";
import { CreateHouse } from "../CreateHouse.js";
import { AppError } from "../../../../utils/AppError.js";
import type { HouseRepository } from "../../../../domain/repositories/HouseRepository.js";
import type { UserRepository } from "../../../../domain/repositories/UserRepository.js";
import type { House } from "../../../../domain/entities/House.js";
import type { User } from "../../../../domain/entities/User.js";

class MockHouseRepository implements HouseRepository {
  private houses: House[] = [];

  async create(data: any): Promise<House> {
    const house: House = {
      id: "test-id",
      address: data.address,
      price: data.price,
      status: data.status,
      sellerId: data.sellerId,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.houses.push(house);
    return house;
  }

  async findById(): Promise<House | null> { return null; }
  async list(): Promise<House[]> { return this.houses; }
  async update(): Promise<House | null> { return null; }
  async delete(): Promise<boolean> { return true; }
}

class MockUserRepository implements UserRepository {
  private users: User[] = [{
    id: "seller-123",
    name: "Test Seller",
    email: "seller@test.com",
    password: "hashed",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  }];

  async findById(id: string): Promise<User | null> {
    return this.users.find(u => u.id === id) || null;
  }

  async findByEmail(): Promise<User | null> { return null; }
  async create(): Promise<User> { throw new Error("Not implemented"); }
  async list(): Promise<User[]> { return this.users; }
  async update(): Promise<User | null> { return null; }
  async delete(): Promise<boolean> { return true; }
}

describe("CreateHouse", () => {
  let houseRepository: MockHouseRepository;
  let userRepository: MockUserRepository;
  let useCase: CreateHouse;

  beforeEach(() => {
    houseRepository = new MockHouseRepository();
    userRepository = new MockUserRepository();
    useCase = new CreateHouse(houseRepository, userRepository);
  });

  it("should create a house with valid data", async () => {
    const input = {
      address: "123 Main St",
      price: 100000,
      status: "available" as const,
      sellerId: "seller-123"
    };

    const result = await useCase.execute(input);

    expect(result.address).toBe(input.address);
    expect(result.price).toBe(input.price);
  });

  it("should throw error when address is empty", async () => {
    const input = {
      address: "",
      price: 100000,
      status: "available" as const,
      sellerId: "seller-123"
    };

    await expect(useCase.execute(input)).rejects.toThrow(AppError);
    await expect(useCase.execute(input)).rejects.toThrow("Address is required");
  });

  it("should throw error when address is only whitespace", async () => {
    const input = {
      address: "   ",
      price: 100000,
      status: "available" as const,
      sellerId: "seller-123"
    };

    await expect(useCase.execute(input)).rejects.toThrow("Address is required");
  });

  it("should throw error when price is zero", async () => {
    const input = {
      address: "123 Main St",
      price: 0,
      status: "available" as const,
      sellerId: "seller-123"
    };

    await expect(useCase.execute(input)).rejects.toThrow("Price must be greater than 0");
  });

  it("should throw error when price is negative", async () => {
    const input = {
      address: "123 Main St",
      price: -100,
      status: "available" as const,
      sellerId: "seller-123"
    };

    await expect(useCase.execute(input)).rejects.toThrow("Price must be greater than 0");
  });

  it("should throw error when sellerId is empty", async () => {
    const input = {
      address: "123 Main St",
      price: 100000,
      status: "available" as const,
      sellerId: ""
    };

    await expect(useCase.execute(input)).rejects.toThrow("Seller ID is required");
  });

  it("should throw error when seller does not exist", async () => {
    const input = {
      address: "123 Main St",
      price: 100000,
      status: "available" as const,
      sellerId: "nonexistent-id"
    };

    await expect(useCase.execute(input)).rejects.toThrow("Seller not found");
  });

  it("should throw error when seller is inactive", async () => {
    userRepository["users"][0].isActive = false;

    const input = {
      address: "123 Main St",
      price: 100000,
      status: "available" as const,
      sellerId: "seller-123"
    };

    await expect(useCase.execute(input)).rejects.toThrow("Seller is inactive");
  });
});
