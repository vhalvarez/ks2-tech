import { request } from "./api";

export type DashboardStats = {
  totalSales: number;
  activeListings: number;
  soldListings: number;
  totalUsers: number;
  activeUsers: number;
};

export const getDashboardStats = () =>
  request<DashboardStats>("/dashboard/stats", { auth: true });
