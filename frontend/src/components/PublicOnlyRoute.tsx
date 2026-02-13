import { Navigate } from "react-router-dom";
import { getToken } from "../utils/storage";
import type { ReactNode } from "react";

type PublicOnlyRouteProps = {
  children: ReactNode;
};

/**
 * Componente que protege rutas públicas (login, register)
 * Si el usuario ya está autenticado, redirige al dashboard
 */
export const PublicOnlyRoute = ({ children }: PublicOnlyRouteProps) => {
  const token = getToken();

  // Si hay token válido, el usuario ya está autenticado
  // Redirigir al dashboard en lugar de mostrar login/register
  if (token) {
    return <Navigate to="/dashboard" replace />;
  }

  // Si no hay token, mostrar la página pública (login/register)
  return children;
};
