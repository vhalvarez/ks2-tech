import type { House, HouseStatus } from "../entities/House.js";

export type CreateHouseInput = {
  address: string;
  price: number;
  status: HouseStatus;
  sellerId: string;
};

export type UpdateHouseInput = {
  address?: string;
  price?: number;
  status?: HouseStatus;
  sellerId?: string;
};

export interface HouseRepository {
  create(data: CreateHouseInput): Promise<House>;
  list(status?: HouseStatus): Promise<House[]>;
  findById(id: string): Promise<House | null>;
  update(id: string, data: UpdateHouseInput): Promise<House | null>;
  delete(id: string): Promise<boolean>;
}
