import type { UserRepository } from "../../../domain/repositories/UserRepository.js";

export class ListUsers {
  constructor(private readonly userRepository: UserRepository) {}

  async execute() {
    const users = await this.userRepository.list();
    return users.map((user) => ({
      id: user.id,
      name: user.name,
      email: user.email,
      isActive: user.isActive
    }));
  }
}
