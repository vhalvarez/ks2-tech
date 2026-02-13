import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../services/auth";
import { Building2, Mail, Lock, UserCircle2 } from "lucide-react";
import { useToast } from "../context/ToastContext";
import { getErrorMessage, SUCCESS_MESSAGES } from "../utils/errorMessages";
import { validatePassword } from "../utils/validation";

export const RegisterPage = () => {
  const navigate = useNavigate();
  const { success, error: showError } = useToast();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    // Validar contraseña antes de enviar
    const passwordError = validatePassword(form.password);
    if (passwordError) {
      showError(passwordError);
      return;
    }

    setLoading(true);
    try {
      await register({ name: form.name, email: form.email, password: form.password });
      success(SUCCESS_MESSAGES.REGISTER_SUCCESS);
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      showError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-[#0f172a]">
       {/* Left Side - Image */}
      <div className="hidden lg:flex w-1/2 relative">
        <div className="absolute inset-0 bg-blue-600/20 mix-blend-multiply z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent z-20"></div>
        <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" 
            alt="Corporate skyscraper" 
            className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="relative z-30 flex flex-col justify-center px-16 text-white h-full w-full">
            <div className="flex items-center gap-3 mb-12 absolute top-12 left-12">
                 <div className="bg-blue-600 p-2 rounded-lg">
                    <Building2 className="w-6 h-6 text-white" />
                 </div>
                 <span className="text-xl font-bold">KS2</span>
            </div>
            
            <div className="max-w-xl">
                 <h1 className="text-4xl font-medium mb-8 leading-tight">
                    "La plataforma más intuitiva para gestionar nuestro portafolio global. Transformó cómo conectamos agentes con clientes."
                </h1>
                
                <div className="flex items-center gap-4">
                    <img src="https://i.pravatar.cc/100?img=11" alt="Testimonial User" className="w-12 h-12 rounded-full border-2 border-blue-500" />
                    <div>
                        <p className="font-bold text-lg">Arthur Pendelton</p>
                        <p className="text-blue-400">Senior Broker, LuxEstates</p>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-12 left-12 flex gap-8 text-sm text-slate-400">
                <a href="#" className="hover:text-white cursor-pointer">Política de Privacidad</a>
                <a href="#" className="hover:text-white cursor-pointer">Términos de Servicio</a>
            </div>
        </div>
      </div>

       {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-[#0f172a] text-white">
        <div className="w-full max-w-lg">
            <div className="mb-8">
                <h2 className="text-3xl font-bold mb-2">Crear una cuenta</h2>
                <p className="text-slate-400">Únete a nuestra red de más de 10,000 profesionales.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Nombre Completo</label>
                    <div className="relative">
                        <UserCircle2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                        <input
                            type="text"
                            placeholder="Juan Perez"
                            className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            value={form.name}
                            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                            required
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Correo electrónico</label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                        <input
                            type="email"
                            placeholder="juan@ejemplo.com"
                            className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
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
                            type="password"
                            placeholder="••••••••"
                            className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            value={form.password}
                            onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
                            minLength={8}
                            required
                        />
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                        Mínimo 8 caracteres con mayúscula, minúscula, número y carácter especial (@$!%*?&)
                    </p>
                </div>

                 <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-blue-500 focus:ring-blue-500 focus:ring-offset-slate-900 cursor-pointer" />
                    <span className="text-sm text-slate-400">
                        Acepto los <a href="#" className="text-blue-500 hover:text-blue-400">Términos</a> y la <a href="#" className="text-blue-500 hover:text-blue-400">Política de Privacidad</a>
                    </span>
                </label>

                <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 rounded-xl transition-all shadow-lg shadow-blue-500/20 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
                >
                    {loading ? "Creando cuenta..." : "Registrarse"}
                </button>
            </form>

            <div className="mt-8 pt-8 border-t border-slate-800 text-center text-sm">
                <span className="text-slate-500">¿Ya tienes una cuenta? </span>
                <Link to="/login" className="px-6 py-2 ml-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 hover:text-white transition-colors border border-slate-700 cursor-pointer">
                    Iniciar Sesión
                </Link>
            </div>
        </div>
      </div>
    </div>
  );
};
