import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../services/auth";
import { useAuth } from "../hooks/useAuth";
import { Building2, Eye, EyeOff, Lock, Mail } from "lucide-react";
import { useToast } from "../context/ToastContext";
import { getErrorMessage, SUCCESS_MESSAGES } from "../utils/errorMessages";

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login: setAuth } = useAuth();
  const { success, error: showError } = useToast();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    try {
      const data = await login(form);
      setAuth(data.token, data.user);
      success(SUCCESS_MESSAGES.LOGIN_SUCCESS);
      navigate("/dashboard");
    } catch (err) {
      showError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-[#0f172a]">
      {/* Left Side - Image */}
      <div className="hidden lg:flex w-1/2 relative bg-slate-900">
        <div className="absolute inset-0 bg-blue-900/20 z-10"></div>
        <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
            alt="Modern building" 
            className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="relative z-20 flex flex-col justify-end p-16 text-white h-full w-full">
            <div className="flex items-center gap-3 mb-6">
                 <div className="bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/20">
                    <Building2 className="w-8 h-8 text-white" />
                 </div>
                 <span className="text-2xl font-bold">KS2 Admin</span>
            </div>
            
            <h1 className="text-5xl font-bold mb-6 leading-tight">
                Gestiona tus propiedades con precisión.
            </h1>
            <p className="text-slate-200 text-lg mb-12 max-w-lg">
                Experimenta la próxima generación de gestión inmobiliaria. Fluido, eficiente y diseñado para profesionales.
            </p>

            <div className="flex items-center gap-4">
                 <div className="flex -space-x-3">
                    {[1,2,3].map(i => (
                        <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center overflow-hidden">
                            <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                        </div>
                    ))}
                 </div>
                 <div className="text-sm">
                    <p className="font-bold">Confían en nosotros</p>
                    <p className="text-slate-300">10,000+ Administradores</p>
                 </div>
            </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-[#0f172a] text-white">
        <div className="w-full max-w-md space-y-8">
            <div className="text-left">
                <h2 className="text-3xl font-bold text-white">Bienvenido de nuevo</h2>
                <p className="text-slate-400 mt-2">Por favor ingresa tus datos para acceder.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Correo electrónico</label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                        <input
                            type="email"
                            placeholder="nombre@empresa.com"
                            className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600/50 focus:border-blue-500 transition-all"
                            value={form.email}
                            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                            required
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Contraseña</label>
                    <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
                            className="w-full pl-10 pr-12 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600/50 focus:border-blue-500 transition-all"
                            value={form.password}
                            onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
                            required
                        />
                        <button 
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 cursor-pointer"
                        >
                            {showPassword ? <EyeOff className="w-5 h-5"/> : <Eye className="w-5 h-5"/>}
                        </button>
                    </div>
                </div>

                <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-all shadow-lg shadow-blue-600/30 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                >
                    {loading ? "Iniciando sesión..." : "Iniciar Sesión"}
                </button>
            </form>

            <div className="text-center text-sm">
                <span className="text-slate-500">¿No tienes una cuenta? </span>
                <Link to="/register" className="font-semibold text-blue-500 hover:text-blue-400 cursor-pointer">Crear cuenta</Link>
            </div>
        </div>
      </div>
    </div>
  );
};
