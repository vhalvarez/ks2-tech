import type { House } from "../services/houses";
import type { HouseFilters } from "../components/houses/SearchFilters";

export const applyHouseFilters = (houses: House[], filters: HouseFilters): House[] => {
  let result = houses;

  if (filters.searchTerm) {
    const term = filters.searchTerm.toLowerCase();
    result = result.filter(house =>
      house.address.toLowerCase().includes(term)
    );
  }

  if (filters.status !== "all") {
    result = result.filter(house => house.status === filters.status);
  }

  if (filters.minPrice > 0) {
    result = result.filter(house => Number(house.price) >= filters.minPrice);
  }

  if (filters.maxPrice > 0) {
    result = result.filter(house => Number(house.price) <= filters.maxPrice);
  }

  return result;
};
