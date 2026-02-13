import { Users, Home } from "lucide-react";
import { StatCard } from "./StatCard";
import { SalesChart } from "./SalesChart";

type StatsGridProps = {
  salesData: Array<{ name: string; value: number }>;
};

export const StatsGrid = ({ salesData }: StatsGridProps) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
    <StatCard
      title="Total Sales"
      value="$4,250,000"
      change="12%"
      trend="up"
      chart={<SalesChart data={salesData} />}
    />

    <StatCard
      title="Active Listings"
      value="124"
      change="-2% vs last month"
      trend="down"
      icon={Home}
      footer="75% Occupancy"
      className="flex flex-col justify-between"
    >
      <div className="w-full bg-slate-800 rounded-full h-2 mt-4">
        <div className="bg-blue-600 h-2 rounded-full w-[75%]"></div>
      </div>
    </StatCard>

    <StatCard
      title="New Users"
      value="45"
      change="+8% vs last month"
      trend="up"
      icon={Users}
      footer="Total 12,345 users"
    >
      <div className="flex -space-x-2 mt-4">
        {[1,2,3,4].map(i => (
          <div key={i} className="w-8 h-8 rounded-full bg-slate-700 border-2 border-[#1e293b] flex items-center justify-center text-xs text-white">
            U{i}
          </div>
        ))}
        <div className="w-8 h-8 rounded-full bg-slate-800 border-2 border-[#1e293b] flex items-center justify-center text-xs text-slate-400">
          +41
        </div>
      </div>
    </StatCard>
  </div>
);
