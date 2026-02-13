import { useCallback, useMemo, useState } from "react";
import { clearToken, getToken, getUser, setToken, setUser } from "../utils/storage";
import type { User } from "../utils/storage";

export const useAuth = () => {
  const [token, setTokenState] = useState<string | null>(() => getToken());
  const [user, setUserState] = useState<User | null>(() => getUser());

  const login = useCallback((newToken: string, newUser: User) => {
    setToken(newToken);
    setTokenState(newToken);
    setUser(newUser);
    setUserState(newUser);
  }, []);

  const logout = useCallback(() => {
    clearToken();
    setTokenState(null);
    setUserState(null);
  }, []);

  const isAuthenticated = useMemo(() => Boolean(token), [token]);

  return { token, user, login, logout, isAuthenticated };
};
