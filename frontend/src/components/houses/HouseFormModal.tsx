import { useEffect, useState, useRef } from "react";
import { X } from "lucide-react";
import { createHouse, updateHouse, type House } from "../../services/houses";
import { listUsers, type User } from "../../services/users";
import { useAuth } from "../../hooks/useAuth";
import { useToast } from "../../context/ToastContext";
import { getErrorMessage, SUCCESS_MESSAGES } from "../../utils/errorMessages";

type HouseFormModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  house?: House | null; // If provided, we are editing
};

import type { CreateHouseInput } from "../../services/houses";

// Tipo interno del formulario que permite price vacío
type HouseFormData = Omit<CreateHouseInput, 'price'> & {
  price: number | string;
};

const EMPTY_FORM: HouseFormData = {
  address: "",
  price: "",
  status: "available",
  sellerId: ""
};

export const HouseFormModal = ({ isOpen, onClose, onSuccess, house }: HouseFormModalProps) => {
  const { user } = useAuth();
  const { success, error: showError } = useToast();
  const [form, setForm] = useState<HouseFormData>(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const prevIsOpenRef = useRef(isOpen);

  // Cargar lista de usuarios al abrir el modal
  useEffect(() => {
    const loadUsers = async () => {
      try {
        const data = await listUsers();
        setUsers(data.filter(u => u.isActive)); // Solo usuarios activos
      } catch (err) {
        showError(getErrorMessage(err));
      }
    };

    if (isOpen) {
      loadUsers().catch(console.error);
    }
  }, [isOpen, showError]);

  useEffect(() => {
    // Solo inicializar el form cuando el modal se ABRE (transición de closed -> open)
    const wasOpened = !prevIsOpenRef.current && isOpen;
    prevIsOpenRef.current = isOpen;

    if (wasOpened) {
      if (house) {
        setForm({
          address: house.address,
          price: house.price, // Mantener como está (puede ser number o string)
          status: house.status,
          sellerId: house.sellerId
        });
      } else {
        setForm({
            ...EMPTY_FORM,
            sellerId: user?.id || ""
        });
      }
      setError(null);
    }
  }, [isOpen, house, user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Convertir el formulario al formato correcto con price como número
      const houseData: CreateHouseInput = {
        ...form,
        price: typeof form.price === 'string' ? parseFloat(form.price) : form.price
      };

      if (house) {
        await updateHouse(house.id, houseData);
        success(SUCCESS_MESSAGES.HOUSE_UPDATED);
      } else {
        await createHouse(houseData);
        success(SUCCESS_MESSAGES.HOUSE_CREATED);
      }
      onSuccess();
      onClose();
    } catch (err) {
      const errorMsg = getErrorMessage(err);
      setError(errorMsg);
      showError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (

    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-[#1e293b] rounded-xl border border-slate-700 w-full max-w-lg shadow-2xl">
        <div className="flex justify-between items-center p-6 border-b border-slate-700">
          <h2 className="text-xl font-bold text-white">
            {house ? "Editar Inmueble" : "Agregar Nuevo Inmueble"}
          </h2>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Dirección</label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all outline-none"
              placeholder="123 Calle Principal, Ciudad"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Precio ($)</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value === "" ? "" : Number(e.target.value) })}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all outline-none"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Estado</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as "available" | "sold" })}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all outline-none"
              >
                <option value="available">Disponible</option>
                <option value="pending">Pendiente</option>
                <option value="sold">Vendido</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Vendedor / Agente</label>
            <select
              value={form.sellerId}
              onChange={(e) => setForm({ ...form, sellerId: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all outline-none"
              required
            >
              <option value="">Selecciona un vendedor...</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} ({u.email})
                </option>
              ))}
            </select>
            <p className="text-xs text-slate-500">
              Selecciona el agente/vendedor responsable de esta propiedad
            </p>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-700">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Guardando..." : house ? "Guardar Cambios" : "Crear Inmueble"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
