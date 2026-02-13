import { request } from "./api";

type AuthResponse = {
  token: string;
  user: { id: string; name: string; email: string; isActive: boolean };
};

type RegisterInput = {
  name: string;
  email: string;
  password: string;
};

type LoginInput = {
  email: string;
  password: string;
};

export const register = (input: RegisterInput) =>
  request<{ id: string; name: string; email: string; isActive: boolean }>("/auth/register", {
    method: "POST",
    body: input
  });

export const login = (input: LoginInput) =>
  request<AuthResponse>("/auth/login", {
    method: "POST",
    body: input
  });
