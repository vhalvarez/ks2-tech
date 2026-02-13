import type { HouseRepository } from "../../../domain/repositories/HouseRepository.js";
import type { UserRepository } from "../../../domain/repositories/UserRepository.js";

export type DashboardStats = {
  totalSales: number;
  activeListings: number;
  soldListings: number;
  totalUsers: number;
  activeUsers: number;
};

export class GetDashboardStats {
  constructor(
    private readonly houseRepository: HouseRepository,
    private readonly userRepository: UserRepository
  ) {}

  async execute(): Promise<DashboardStats> {
    const [allHouses, allUsers] = await Promise.all([
      this.houseRepository.list(),
      this.userRepository.list()
    ]);

    const soldHouses = allHouses.filter(h => h.status === "sold");
    const activeHouses = allHouses.filter(h => h.status === "available");
    const activeUsers = allUsers.filter(u => u.isActive);

    const totalSales = soldHouses.reduce((sum, h) => sum + Number(h.price), 0);

    return {
      totalSales,
      activeListings: activeHouses.length,
      soldListings: soldHouses.length,
      totalUsers: allUsers.length,
      activeUsers: activeUsers.length
    };
  }
}
