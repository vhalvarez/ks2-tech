import { getToken, clearToken } from "../utils/storage";
import { ApiError } from "../utils/errors";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:4000";
const REQUEST_TIMEOUT = 10000;

type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

type RequestOptions = {
  method?: HttpMethod;
  body?: unknown;
  auth?: boolean;
  timeout?: number;
};

export const request = async <T>(path: string, options: RequestOptions = {}): Promise<T> => {
  const controller = new AbortController();
  const timeoutId = setTimeout(
    () => controller.abort(),
    options.timeout ?? REQUEST_TIMEOUT
  );

  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json"
    };

    if (options.auth) {
      const token = getToken();
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
    }

    const response = await fetch(`${API_URL}${path}`, {
      method: options.method ?? "GET",
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined,
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const data = await response.json().catch(() => ({ message: "Request failed" }));

      // Si es 401 y NO estamos en páginas de auth, limpiar token y redirigir
      if (response.status === 401) {
        const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';
        const isAuthPage = currentPath === '/login' || currentPath === '/register';
        const isAuthEndpoint = path === '/auth/login' || path === '/auth/register';

        // Solo limpiar token y redirigir si NO estamos en página de auth
        // Y NO es un endpoint de autenticación (para que el usuario vea el error)
        if (!isAuthPage && !isAuthEndpoint) {
          clearToken();
          if (typeof window !== 'undefined') {
            window.location.href = '/login';
          }
        }
      }

      throw new ApiError(
        data.message ?? "Request failed",
        response.status,
        data
      );
    }

    return response.json() as Promise<T>;
  } catch (error) {
    clearTimeout(timeoutId);

    if (error instanceof ApiError) {
      throw error;
    }

    if (error instanceof Error && error.name === 'AbortError') {
      throw new ApiError('Request timeout', 408);
    }

    throw new ApiError('Network error', 0, error);
  }
};
