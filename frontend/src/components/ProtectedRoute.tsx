import { Navigate } from "react-router-dom";
import { getToken, clearToken } from "../utils/storage";
import type { ReactNode } from "react";

type ProtectedRouteProps = {
  children: ReactNode;
};

const isValidJWT = (token: string): boolean => {
  const parts = token.split('.');
  if (parts.length !== 3) return false;

  try {
    // Verificar que el payload se pueda decodificar
    const payload = JSON.parse(atob(parts[1]));

    // Verificar si el token ha expirado
    if (payload.exp) {
      const now = Math.floor(Date.now() / 1000);
      if (payload.exp < now) {
        return false;
      }
    }

    return true;
  } catch {
    return false;
  }
};

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const token = getToken();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Validar formato y expiración del token
  if (!isValidJWT(token)) {
    clearToken();
    return <Navigate to="/login" replace />;
  }

  return children;
};
