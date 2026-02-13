import { useEffect, useState, useMemo } from "react";
import {
  Search,
  Plus,
  Filter,
  Edit2,
  Trash2,
  MapPin,
  DollarSign
} from "lucide-react";
import { listHouses, deleteHouse, type House } from "../services/houses";
import { HouseFormModal } from "../components/houses/HouseFormModal";
import { Layout } from "../components/layout/Layout";
import { useToast } from "../context/ToastContext";
import { getErrorMessage, SUCCESS_MESSAGES } from "../utils/errorMessages";
import clsx from "clsx";

export const HousesPage = () => {
  const [houses, setHouses] = useState<House[]>([]);
  const [loading, setLoading] = useState(true);
  const { success, error: showError } = useToast();

  // Filters
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "available" | "pending" | "sold">("all");
  const [priceRange, setPriceRange] = useState<{min: string, max: string}>({ min: "", max: "" });

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedHouse, setSelectedHouse] = useState<House | null>(null);

  const loadHouses = async () => {
    try {
      setLoading(true);
      const data = await listHouses();
      setHouses(data);
    } catch (err) {
      showError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHouses();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("¿Estás seguro de eliminar esta propiedad? Esta acción no se puede deshacer.")) return;
    try {
      await deleteHouse(id);
      success(SUCCESS_MESSAGES.HOUSE_DELETED);
      await loadHouses();
    } catch (err) {
      showError(getErrorMessage(err));
    }
  };

  const handleEdit = (house: House) => {
    setSelectedHouse(house);
    setIsModalOpen(true);
  };

  const handleCreate = () => {
    setSelectedHouse(null);
    setIsModalOpen(true);
  };

  const onModalSuccess = async () => {
    await loadHouses();
  };

  const filteredHouses = useMemo(() => {
    return houses.filter(house => {
      // Search term
      const matchesSearch = 
        house.address.toLowerCase().includes(searchTerm.toLowerCase()) || 
        house.id.toLowerCase().includes(searchTerm.toLowerCase());

      // Status filter
      const matchesStatus = statusFilter === "all" || house.status === statusFilter;

      // Price filter
      const price = Number(house.price);
      const min = priceRange.min ? Number(priceRange.min) : 0;
      const max = priceRange.max ? Number(priceRange.max) : Infinity;
      const matchesPrice = price >= min && price <= max;

      return matchesSearch && matchesStatus && matchesPrice;
    });
  }, [houses, searchTerm, statusFilter, priceRange]);

  const formatCurrency = (value: number) => 
    new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'USD' }).format(value);



  return (
    <Layout>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Inmuebles</h1>
          <p className="text-slate-400">Gestiona tus listados de propiedades e inventario.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleCreate}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors shadow-lg shadow-blue-900/20"
          >
            <Plus className="w-4 h-4" />
            Agregar Inmueble
          </button>
        </div>
      </div>

       {/* Filters */}
      <div className="bg-[#1e293b] rounded-xl border border-slate-800 p-4 mb-6">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <input 
              type="text" 
              placeholder="Buscar propiedades por dirección..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-slate-300 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            />
          </div>

          {/* Filters Group */}
          <div className="flex flex-wrap items-center gap-3">
             
             {/* Status Filter */}
             <div className="relative">
                <select 
                    className="appearance-none bg-slate-900 border border-slate-700 text-slate-300 rounded-lg pl-4 pr-10 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as "all" | "available" | "pending" | "sold")}
                >
                    <option value="all">Todos los Estados</option>
                    <option value="available">Disponible</option>
                    <option value="pending">Pendiente</option>
                    <option value="sold">Vendido</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">
                    <Filter className="w-4 h-4" />
                </div>
             </div>

             {/* Price Filter */}
             <div className="flex items-center gap-2 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2">
                <DollarSign className="w-4 h-4 text-slate-500" />
                <input 
                    type="number" 
                    placeholder="Min" 
                    className="bg-transparent w-20 text-slate-300 placeholder-slate-600 text-sm focus:outline-none"
                    value={priceRange.min}
                    onChange={(e) => setPriceRange({...priceRange, min: e.target.value})}
                />
                <span className="text-slate-600">-</span>
                <input 
                    type="number" 
                    placeholder="Max" 
                    className="bg-transparent w-20 text-slate-300 placeholder-slate-600 text-sm focus:outline-none"
                    value={priceRange.max}
                    onChange={(e) => setPriceRange({...priceRange, max: e.target.value})}
                />
             </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="bg-[#1e293b] rounded-xl border border-slate-800 overflow-hidden min-h-[400px]">
        {loading ? (
             <div className="flex items-center justify-center h-64">
                <div className="text-slate-400">Cargando propiedades...</div>
             </div>
        ) : (
            <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-400">
                <thead className="bg-slate-900/50 text-xs uppercase font-bold text-slate-500 tracking-wider">
                <tr>
                    <th className="px-6 py-4">Propiedad</th>
                    <th className="px-6 py-4">Estado</th>
                    <th className="px-6 py-4">Precio</th>
                    <th className="px-6 py-4">Vendedor/Agente</th>
                    <th className="px-6 py-4 text-right">Acciones</th>
                </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                {filteredHouses.length === 0 ? (
                    <tr>
                        <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                            No se encontraron propiedades con esos criterios.
                        </td>
                    </tr>
                ) : (
                    filteredHouses.map((house) => (
                        <tr key={house.id} className="hover:bg-slate-800/30 transition-colors group">
                             <td className="px-6 py-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-slate-800 shrink-0">
                                        <img 
                                            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80" 
                                            alt={house.address} 
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div>
                                        <div className="font-medium text-white text-base mb-1">{house.address.split(',')[0]}</div>
                                        <div className="flex items-center gap-1 text-xs text-slate-500">
                                            <MapPin className="w-3 h-3" />
                                            {house.address}
                                        </div>
                                    </div>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <span className={clsx(
                                    "px-3 py-1 rounded-full text-xs font-medium border capitalize",
                                    house.status === "available" && "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
                                    (house.status as string) === "pending" && "bg-orange-500/10 text-orange-400 border-orange-500/20",
                                    house.status === "sold" && "bg-blue-500/10 text-blue-400 border-blue-500/20"
                                )}>
                                    {house.status === "available" ? "Disponible" : 
                                     house.status === "pending" ? "Pendiente" : 
                                     house.status === "sold" ? "Vendido" : house.status}
                                </span>
                            </td>
                            <td className="px-6 py-4 font-medium text-white">
                                {formatCurrency(Number(house.price))}
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-2">
                                     <div className="w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center text-xs text-white font-bold">
                                        {house.seller?.name.charAt(0).toUpperCase() || 'S'}
                                     </div>
                                     <div className="flex flex-col">
                                       <span className="text-slate-300 text-sm font-medium">
                                         {house.seller?.name || `Vendedor ${house.sellerId.substring(0,4)}...`}
                                       </span>
                                       {house.seller?.email && (
                                         <span className="text-slate-500 text-xs">{house.seller.email}</span>
                                       )}
                                     </div>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button 
                                        onClick={() => handleEdit(house)}
                                        className="p-2 text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-colors"
                                        title="Edit Property"
                                    >
                                        <Edit2 className="w-4 h-4" />
                                    </button>
                                    <button 
                                        onClick={() => handleDelete(house.id)}
                                        className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                                        title="Delete Property"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))
                )}
                </tbody>
            </table>
            </div>
        )}
      </div>

      <HouseFormModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={onModalSuccess}
        house={selectedHouse}
      />
    </Layout>
  );
};
