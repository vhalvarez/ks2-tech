import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { updateUser, type User, type UpdateUserInput } from "../services/users";
import { useToast } from "../context/ToastContext";
import { getErrorMessage, SUCCESS_MESSAGES } from "../utils/errorMessages";
import { validatePassword } from "../utils/validation";

type EditUserModalProps = {
  user: User | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
};

export const EditUserModal = ({ user, isOpen, onClose, onSuccess }: EditUserModalProps) => {
  const { success, error: showError } = useToast();
  const [form, setForm] = useState<UpdateUserInput>({
    name: "",
    email: "",
    password: "",
    isActive: true
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user && isOpen) {
      setForm({
        name: user.name,
        email: user.email,
        password: "", // Dejar vacío - solo cambiar si se ingresa
        isActive: user.isActive
      });
    }
  }, [user, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Si se ingresó password, validarlo
    if (form.password && form.password.length > 0) {
      const passwordError = validatePassword(form.password);
      if (passwordError) {
        showError(passwordError);
        return;
      }
    }

    setLoading(true);
    try {
      // Crear objeto de actualización (excluir password si está vacío)
      const updateData: UpdateUserInput = {
        name: form.name,
        email: form.email,
        isActive: form.isActive
      };

      if (form.password && form.password.length > 0) {
        updateData.password = form.password;
      }

      await updateUser(user!.id, updateData);
      success(SUCCESS_MESSAGES.USER_UPDATED);
      onSuccess();
      onClose();
    } catch (err) {
      showError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || !user) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-[#1e293b] rounded-xl border border-slate-700 w-full max-w-lg shadow-2xl">
        <div className="flex justify-between items-center p-6 border-b border-slate-700">
          <h2 className="text-xl font-bold text-white">Editar Usuario</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Nombre</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">
              Nueva Contraseña (opcional)
            </label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              placeholder="Dejar vacío para mantener la actual"
            />
            <p className="text-xs text-slate-500">
              Mínimo 8 caracteres con mayúscula, minúscula, número y carácter especial
            </p>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.isActive ?? true}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              className="rounded border-slate-700 bg-slate-900 text-blue-600 focus:ring-blue-500/50"
            />
            <label className="text-sm text-slate-300">Usuario activo</label>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-slate-300 hover:bg-slate-800 rounded-lg transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg disabled:opacity-50 transition-colors"
            >
              {loading ? "Guardando..." : "Guardar Cambios"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
