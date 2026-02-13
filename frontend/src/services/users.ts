import { request } from "./api";

export type User = {
  id: string;
  name: string;
  email: string;
  isActive: boolean;
};

export type CreateUserInput = {
  name: string;
  email: string;
  password: string;
  isActive?: boolean;
};

export type UpdateUserInput = {
  name?: string;
  email?: string;
  password?: string;
  isActive?: boolean;
};

export const listUsers = () => request<User[]>("/users", { auth: true });

export const createUser = (input: CreateUserInput) =>
  request<User>("/users", { method: "POST", body: input, auth: true });

export const updateUser = (id: string, input: UpdateUserInput) =>
  request<User>(`/users/${id}`, { method: "PUT", body: input, auth: true });

export const deleteUser = (id: string) =>
  request<{ success: boolean }>(`/users/${id}`, { method: "DELETE", auth: true });
