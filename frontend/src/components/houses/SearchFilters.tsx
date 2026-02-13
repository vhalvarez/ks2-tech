import { Search } from "lucide-react";

export type HouseFilters = {
  searchTerm: string;
  status: "all" | "available" | "sold";
  minPrice: number;
  maxPrice: number;
};

type SearchFiltersProps = {
  filters: HouseFilters;
  onChange: (filters: HouseFilters) => void;
};

const MAX_PRICE_LIMIT = 10000000;

export const SearchFilters = ({ filters, onChange }: SearchFiltersProps) => {
  const updateFilter = <K extends keyof HouseFilters>(key: K, value: HouseFilters[K]) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <div className="bg-[#1e293b] rounded-xl border border-slate-800 p-4 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
          <input
            type="text"
            placeholder="Buscar por dirección..."
            value={filters.searchTerm}
            onChange={(e) => updateFilter("searchTerm", e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-slate-300 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
        </div>

        <select
          value={filters.status}
          onChange={(e) => updateFilter("status", e.target.value as HouseFilters["status"])}
          className="bg-slate-900 border border-slate-700 text-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
        >
          <option value="all">Todos los estados</option>
          <option value="available">Disponible</option>
          <option value="sold">Vendido</option>
        </select>

        <input
          type="number"
          placeholder="Precio mínimo"
          value={filters.minPrice || ""}
          onChange={(e) => updateFilter("minPrice", Number(e.target.value))}
          className="bg-slate-900 border border-slate-700 text-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          min="0"
        />

        <input
          type="number"
          placeholder="Precio máximo"
          value={filters.maxPrice || ""}
          onChange={(e) => updateFilter("maxPrice", Number(e.target.value))}
          className="bg-slate-900 border border-slate-700 text-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          max={MAX_PRICE_LIMIT}
        />
      </div>
    </div>
  );
};
