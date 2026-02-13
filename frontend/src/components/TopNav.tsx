import { NavLink } from "react-router-dom";
import { clearToken } from "../utils/storage";

type TopNavProps = {
  onLogout?: () => void;
};

export const TopNav = ({ onLogout }: TopNavProps) => {
  const handleLogout = () => {
    clearToken();
    onLogout?.();
  };

  return (
    <nav className="nav">
      <div className="nav__links">
        <NavLink to="/users">Usuarios</NavLink>
        <NavLink to="/houses">Inmuebles</NavLink>
      </div>
      <button type="button" onClick={handleLogout}>
        Salir
      </button>
    </nav>
  );
};
