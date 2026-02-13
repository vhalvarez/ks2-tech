import type { CreateUserInput, UpdateUserInput, UserRepository } from "../../domain/repositories/UserRepository.js";
import type { User } from "../../domain/entities/User.js";
import { UserModel } from "../models/index.js";

export class SequelizeUserRepository implements UserRepository {
  async create(data: CreateUserInput): Promise<User> {
    const user = await UserModel.create(data as any);
    return user.toJSON() as User;
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await UserModel.findOne({ where: { email } });
    return user ? (user.toJSON() as User) : null;
  }

  async findById(id: string): Promise<User | null> {
    const user = await UserModel.findByPk(id);
    return user ? (user.toJSON() as User) : null;
  }

  async list(): Promise<User[]> {
    const users = await UserModel.findAll();
    return users.map((user) => user.toJSON() as User);
  }

  async update(id: string, data: UpdateUserInput): Promise<User | null> {
    const user = await UserModel.findByPk(id);
    if (!user) {
      return null;
    }
    await user.update(data);
    return user.toJSON() as User;
  }

  async delete(id: string): Promise<boolean> {
    const deleted = await UserModel.destroy({ where: { id } });
    return deleted > 0;
  }
}
