import { useEffect, useState } from "react";
import { Layout } from "../components/layout/Layout";
import { getDashboardStats, type DashboardStats } from "../services/dashboard";
import { listHouses, type House } from "../services/houses";
import { listUsers, type User } from "../services/users";
import { Home, DollarSign } from "lucide-react";
import clsx from "clsx";

export const DashboardPage = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentHouses, setRecentHouses] = useState<House[]>([]);
  const [recentUsers, setRecentUsers] = useState<User[]>([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [statsData, housesData, usersData] = await Promise.all([
          getDashboardStats(),
          listHouses(),
          listUsers()
        ]);

        setStats(statsData);
        setRecentHouses(housesData.slice(0, 5)); // Últimos 5 inmuebles
        setRecentUsers(usersData.filter(u => u.isActive).slice(0, 5)); // Últimos 5 usuarios activos
      } catch (err) {
        console.error("Error loading dashboard data:", err);
      }
    };
    loadData().catch(console.error);
  }, []);

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'USD' }).format(value);

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-2">Resumen del Dashboard</h1>
        <p className="text-slate-400">Bienvenido de nuevo, aquí está lo que sucede hoy.</p>
      </div>

      {/* Gráfico Circular de Propiedades */}
      {stats && (
        <div className="bg-[#1e293b] rounded-xl border border-slate-800 p-6 mb-8">
          <h2 className="text-lg font-bold text-white mb-6">Estadísticas Visuales</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Gráfico de Dona - Propiedades */}
            <div className="flex flex-col items-center justify-center">
              <h3 className="text-sm font-medium text-slate-400 mb-6">Distribución de Propiedades</h3>

              {/* Donut Chart */}
              <div className="relative w-48 h-48">
                {/* SVG Donut */}
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  {/* Background circle */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#1e293b"
                    strokeWidth="12"
                  />

                  {/* Disponibles - Azul */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="12"
                    strokeDasharray={`${stats.activeListings + stats.soldListings > 0
                      ? (stats.activeListings / (stats.activeListings + stats.soldListings)) * 251.2
                      : 0} 251.2`}
                    className="transition-all duration-700 ease-in-out"
                    strokeLinecap="round"
                  />

                  {/* Vendidas - Verde */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="12"
                    strokeDasharray={`${stats.activeListings + stats.soldListings > 0
                      ? (stats.soldListings / (stats.activeListings + stats.soldListings)) * 251.2
                      : 0} 251.2`}
                    strokeDashoffset={`-${stats.activeListings + stats.soldListings > 0
                      ? (stats.activeListings / (stats.activeListings + stats.soldListings)) * 251.2
                      : 0}`}
                    className="transition-all duration-700 ease-in-out"
                    strokeLinecap="round"
                  />
                </svg>

                {/* Centro - Total */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-3xl font-bold text-white">{stats.activeListings + stats.soldListings}</div>
                  <div className="text-xs text-slate-400 mt-1">Total</div>
                </div>
              </div>

              {/* Leyenda */}
              <div className="mt-6 space-y-3 w-full">
                <div className="flex items-center justify-between px-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    <span className="text-sm text-slate-300">Disponibles</span>
                  </div>
                  <span className="text-sm font-bold text-white">{stats.activeListings}</span>
                </div>
                <div className="flex items-center justify-between px-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                    <span className="text-sm text-slate-300">Vendidas</span>
                  </div>
                  <span className="text-sm font-bold text-white">{stats.soldListings}</span>
                </div>
              </div>
            </div>

            {/* Mini Gráficos Circulares */}
            <div className="grid grid-cols-2 gap-6">
              {/* Ventas Totales */}
              <div className="flex flex-col items-center justify-center p-4 bg-slate-800/30 rounded-xl">
                <div className="relative w-24 h-24 mb-3">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#1e293b" strokeWidth="8" />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="8"
                      strokeDasharray="251.2 251.2"
                      className="transition-all duration-700"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <DollarSign className="w-8 h-8 text-emerald-400" />
                  </div>
                </div>
                <div className="text-xl font-bold text-white">{formatCurrency(stats.totalSales)}</div>
                <div className="text-xs text-slate-400 mt-1">Ventas Totales</div>
              </div>

              {/* Usuarios Activos */}
              <div className="flex flex-col items-center justify-center p-4 bg-slate-800/30 rounded-xl">
                <div className="relative w-24 h-24 mb-3">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#1e293b" strokeWidth="8" />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#8b5cf6"
                      strokeWidth="8"
                      strokeDasharray={`${stats.totalUsers > 0 ? (stats.activeUsers / stats.totalUsers) * 251.2 : 0} 251.2`}
                      className="transition-all duration-700"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="text-lg font-bold text-white">{stats.activeUsers}</div>
                    <div className="text-[10px] text-slate-500">/{stats.totalUsers}</div>
                  </div>
                </div>
                <div className="text-xs text-slate-400 text-center">Usuarios Activos</div>
              </div>

              {/* Tasa de Conversión */}
              <div className="flex flex-col items-center justify-center p-4 bg-slate-800/30 rounded-xl">
                <div className="relative w-24 h-24 mb-3">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#1e293b" strokeWidth="8" />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="8"
                      strokeDasharray={`${stats.activeListings + stats.soldListings > 0
                        ? (stats.soldListings / (stats.activeListings + stats.soldListings)) * 251.2
                        : 0} 251.2`}
                      className="transition-all duration-700"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-lg font-bold text-white">
                      {stats.activeListings + stats.soldListings > 0
                        ? Math.round((stats.soldListings / (stats.activeListings + stats.soldListings)) * 100)
                        : 0}%
                    </div>
                  </div>
                </div>
                <div className="text-xs text-slate-400 text-center">Tasa de Venta</div>
              </div>

              {/* Total Propiedades */}
              <div className="flex flex-col items-center justify-center p-4 bg-slate-800/30 rounded-xl">
                <div className="relative w-24 h-24 mb-3">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#1e293b" strokeWidth="8" />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth="8"
                      strokeDasharray="251.2 251.2"
                      className="transition-all duration-700"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Home className="w-8 h-8 text-blue-400" />
                  </div>
                </div>
                <div className="text-xl font-bold text-white">{stats.activeListings + stats.soldListings}</div>
                <div className="text-xs text-slate-400 text-center">Total Propiedades</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Recent Activity Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Últimas Propiedades */}
        <div className="bg-[#1e293b] rounded-xl border border-slate-800 p-6">
          <h2 className="text-lg font-bold text-white mb-4">Últimas Propiedades</h2>
          {recentHouses.length > 0 ? (
            <div className="space-y-3">
              {recentHouses.map((house) => (
                <div key={house.id} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                  <div className="flex-1">
                    <p className="text-white text-sm font-medium truncate">{house.address}</p>
                    <p className="text-slate-400 text-xs">{formatCurrency(Number(house.price))}</p>
                  </div>
                  <span className={clsx(
                    "px-2 py-1 rounded-full text-xs font-medium",
                    house.status === "available" && "bg-blue-500/10 text-blue-400",
                    house.status === "sold" && "bg-emerald-500/10 text-emerald-400",
                    (house.status as string) === "pending" && "bg-orange-500/10 text-orange-400"
                  )}>
                    {house.status === "available" ? "Disponible" :
                     house.status === "sold" ? "Vendido" :
                     house.status === "pending" ? "Pendiente" : house.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-slate-500 text-sm text-center py-8">No hay propiedades registradas</p>
          )}
        </div>

        {/* Usuarios Recientes */}
        <div className="bg-[#1e293b] rounded-xl border border-slate-800 p-6">
          <h2 className="text-lg font-bold text-white mb-4">Usuarios Activos</h2>
          {recentUsers.length > 0 ? (
            <div className="space-y-3">
              {recentUsers.map((user) => (
                <div key={user.id} className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg">
                  <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-white font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">{user.name}</p>
                    <p className="text-slate-400 text-xs truncate">{user.email}</p>
                  </div>
                  <span className="px-2 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-xs font-medium shrink-0">
                    Activo
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-slate-500 text-sm text-center py-8">No hay usuarios activos</p>
          )}
        </div>
      </div>

    </Layout>
  );
};
