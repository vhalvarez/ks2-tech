import { 
  LayoutDashboard, 
  Users, 
  Building2, 
  LogOut 
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import clsx from "clsx";
import { useAuth } from "../../hooks/useAuth";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Usuarios", href: "/users", icon: Users },
  { name: "Inmuebles", href: "/houses", icon: Building2 },
];

export const Sidebar = ({ onLogout }: { onLogout?: () => void }) => {
  const location = useLocation();
  const { user } = useAuth();

  return (
    <div className="flex flex-col w-64 bg-[#0f172a] border-r border-slate-800 text-slate-300 h-screen fixed left-0 top-0 overflow-y-auto">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-8">
        <div className="bg-blue-600 p-2 rounded-lg">
          <Building2 className="w-6 h-6 text-white" />
        </div>
        <span className="text-xl font-bold text-white">KS2</span>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-4 space-y-8">
        <div>
          <ul className="space-y-1">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className={clsx(
                      "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors group",
                      isActive
                        ? "bg-blue-600/10 text-blue-500 font-medium"
                        : "hover:bg-slate-800/50 hover:text-white"
                    )}
                  >
                    <item.icon
                      className={clsx(
                        "w-5 h-5 transition-colors",
                         isActive ? "text-blue-500" : "text-slate-400 group-hover:text-white"
                      )}
                    />
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-slate-800/50">
        <div className="flex items-center gap-3 px-2">
          <div className="w-10 h-10 rounded-full bg-orange-200 flex items-center justify-center text-orange-700 font-bold">
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{user?.name || "User"}</p>
            <p className="text-xs text-slate-500 truncate">{user?.email || ""}</p>
          </div>
          <button 
            onClick={onLogout}
            className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-400 hover:text-white"
            title="Sign out"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
