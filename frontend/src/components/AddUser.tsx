import { useState } from "react";
import type { CreateUserInput } from "../services/users";
import { validatePassword } from "../utils/validation";

type AddUserProps = {
  onSubmit: (input: CreateUserInput) => Promise<void>;
};

export const AddUser = ({ onSubmit }: AddUserProps) => {
  const [form, setForm] = useState<CreateUserInput>({
    name: "",
    email: "",
    password: "",
    isActive: true
  });
  const [loading, setLoading] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const handleChange = (key: keyof CreateUserInput, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handlePasswordChange = (password: string) => {
    handleChange("password", password);
    const error = validatePassword(password);
    setPasswordError(error);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const passwordValidation = validatePassword(form.password);
    if (passwordValidation) {
      setPasswordError(passwordValidation);
      return;
    }

    setLoading(true);
    try {
      await onSubmit(form);
      setForm({ name: "", email: "", password: "", isActive: true });
      setPasswordError(null);
    } catch (err) {
      // El error ya fue manejado por el padre (UsersPage)
      // Solo mantenemos el formulario abierto
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Nombre</label>
          <input
            value={form.name}
            onChange={(event) => handleChange("name", event.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all outline-none"
            placeholder="Ej: Juan Perez"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Email</label>
          <input
            type="email"
            value={form.email}
            onChange={(event) => handleChange("email", event.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all outline-none"
            placeholder="juan@ejemplo.com"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Contraseña</label>
          <input
            type="password"
            value={form.password}
            onChange={(event) => handlePasswordChange(event.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all outline-none"
            placeholder="••••••••"
            minLength={8}
            required
          />
          {passwordError && (
            <span className="text-red-500 text-xs mt-1 block">{passwordError}</span>
          )}
          <p className="text-slate-500 text-xs">
            Mínimo 8 caracteres con mayúscula, minúscula, número y carácter especial
          </p>
        </div>

        <div className="flex items-center h-full pt-8">
            <label className="flex items-center gap-2 cursor-pointer">
                <input
                type="checkbox"
                checked={form.isActive ?? true}
                onChange={(event) => handleChange("isActive", event.target.checked)}
                className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-blue-500 focus:ring-blue-500 focus:ring-offset-slate-900 cursor-pointer"
                />
                <span className="text-sm text-slate-300">Usuario Activo</span>
            </label>
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <button 
            type="submit" 
            disabled={loading}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-900/20"
        >
            {loading ? "Guardando..." : "Crear Usuario"}
        </button>
      </div>
    </form>
  );
};
