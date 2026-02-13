import type { CreateHouseInput, HouseRepository, UpdateHouseInput } from "../../domain/repositories/HouseRepository.js";
import type { House, HouseStatus } from "../../domain/entities/House.js";
import { HouseModel, UserModel } from "../models/index.js";

export class SequelizeHouseRepository implements HouseRepository {
  async create(data: CreateHouseInput): Promise<House> {
    const house = await HouseModel.create(data as any);
    return house.toJSON() as House;
  }

  async list(status?: HouseStatus): Promise<House[]> {
    const houses = await HouseModel.findAll({
      where: status ? { status } : undefined,
      include: [{
        model: UserModel,
        as: "seller",
        attributes: ["id", "name", "email"]
      }]
    });
    return houses.map((house) => house.toJSON() as House);
  }

  async findById(id: string): Promise<House | null> {
    const house = await HouseModel.findByPk(id, {
      include: [{
        model: UserModel,
        as: "seller",
        attributes: ["id", "name", "email"]
      }]
    });
    return house ? (house.toJSON() as House) : null;
  }

  async update(id: string, data: UpdateHouseInput): Promise<House | null> {
    const house = await HouseModel.findByPk(id);
    if (!house) {
      return null;
    }
    await house.update(data);
    return house.toJSON() as House;
  }

  async delete(id: string): Promise<boolean> {
    const deleted = await HouseModel.destroy({ where: { id } });
    return deleted > 0;
  }
}
