import { request } from "./api";

export type House = {
  id: string;
  address: string;
  price: number;
  status: "available" | "pending" | "sold";
  sellerId: string;
  seller?: {
    id: string;
    name: string;
    email: string;
  };
};

export type CreateHouseInput = {
  address: string;
  price: number;
  status: "available" | "pending" | "sold";
  sellerId: string;
};

export type UpdateHouseInput = Partial<CreateHouseInput>;

export const listHouses = (status?: "available" | "pending" | "sold") => {
  const query = status ? `?status=${status}` : "";
  return request<House[]>(`/houses${query}`, { auth: true });
};

export const createHouse = (input: CreateHouseInput) =>
  request<House>("/houses", { method: "POST", body: input, auth: true });

export const getHouse = (id: string) => request<House>(`/houses/${id}`, { auth: true });

export const updateHouse = (id: string, input: UpdateHouseInput) =>
  request<House>(`/houses/${id}`, { method: "PUT", body: input, auth: true });

export const deleteHouse = (id: string) =>
  request<{ success: boolean }>(`/houses/${id}`, { method: "DELETE", auth: true });
