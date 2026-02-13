import { useNavigate } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { clearToken } from "../../utils/storage";
import { useAuth } from "../../hooks/useAuth";
import { useToast } from "../../context/ToastContext";
import { LogOut, User as UserIcon } from "lucide-react";
import { useState, useRef, useEffect } from "react";


interface LayoutProps {
  children: React.ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  const navigate = useNavigate();
  const { info } = useToast();
  const { user } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleLogout = () => {
    clearToken();
    info("Sesión cerrada correctamente");
    navigate("/login");
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-300 font-sans">
      <Sidebar onLogout={handleLogout} />
      
      <main className="ml-64 p-8">
        {/* Top Header Area (Search, Notifications, Add Button) */}
        <header className="flex items-center justify-end mb-8 gap-4">
            {/* User Info & Dropdown */}
            <div className="flex items-center gap-3 pl-4 border-l border-slate-700">
                <div className="text-right hidden md:block">
                    <p className="text-sm font-medium text-white">{user?.name}</p>
                    <p className="text-xs text-slate-400">{user?.email}</p>
                </div>

                <div className="relative" ref={dropdownRef}>
                    <button 
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="block focus:outline-none transition-transform active:scale-95"
                    >
                        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-semibold text-white shadow-lg shadow-blue-900/20 hover:ring-2 hover:ring-blue-500 hover:ring-offset-2 hover:ring-offset-[#0f172a] transition-all">
                            {user?.name?.charAt(0).toUpperCase() || "U"}
                        </div>
                    </button>

                    {/* Dropdown Menu */}
                    {isDropdownOpen && (
                        <div className="absolute right-0 mt-2 w-48 bg-[#1e293b] border border-slate-700 rounded-xl shadow-xl py-1 z-50 animate-in fade-in zoom-in-95 duration-200">
                            <div className="px-4 py-2 border-b border-slate-700 md:hidden">
                                <p className="text-sm font-medium text-white">{user?.name}</p>
                                <p className="text-xs text-slate-400 truncate">{user?.email}</p>
                            </div>
                            
                            <button className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white flex items-center gap-2 transition-colors">
                                <UserIcon className="w-4 h-4" />
                                Mi Perfil
                            </button>
                            
                            <div className="border-t border-slate-700 my-1"></div>
                            
                            <button 
                                onClick={handleLogout}
                                className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 flex items-center gap-2 transition-colors"
                            >
                                <LogOut className="w-4 h-4" />
                                Cerrar Sesión
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>

        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {children}
        </div>
      </main>
    </div>
  );
};
