import type { User } from "../entities/User.js";

export type CreateUserInput = {
  name: string;
  email: string;
  password: string;
  isActive?: boolean;
};

export type UpdateUserInput = {
  name?: string;
  email?: string;
  password?: string;
  isActive?: boolean;
};

export interface UserRepository {
  create(data: CreateUserInput): Promise<User>;
  findByEmail(email: string): Promise<User | null>;
  findById(id: string): Promise<User | null>;
  list(): Promise<User[]>;
  update(id: string, data: UpdateUserInput): Promise<User | null>;
  delete(id: string): Promise<boolean>;
}
