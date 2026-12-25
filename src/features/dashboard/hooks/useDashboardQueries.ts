
import { useQuery } from "@tanstack/react-query";
import { dashboardApi } from "../api/dashboardApi";

export const dashboardQueryKeys = {
  all: ["dashboard"] as const,
  kpiMetrics: () => [...dashboardQueryKeys.all, "kpi-metrics"] as const,
  revenue: () => [...dashboardQueryKeys.all, "revenue"] as const,
  orders: () => [...dashboardQueryKeys.all, "orders"] as const,
  recentTransactions: () =>
    [...dashboardQueryKeys.all, "recent-transactions"] as const,
};

export const useDashboardKpiMetrics = () =>
  useQuery({
    queryKey: dashboardQueryKeys.kpiMetrics(),
    queryFn: dashboardApi.getKpiMetrics,
  });

export const useDashboardRevenue = () =>
  useQuery({
    queryKey: dashboardQueryKeys.revenue(),
    queryFn: dashboardApi.getRevenueData,
  });

export const useDashboardOrders = () =>
  useQuery({
    queryKey: dashboardQueryKeys.orders(),
    queryFn: dashboardApi.getOrdersData,
  });

export const useDashboardRecentTransactions = () =>
  useQuery({
    queryKey: dashboardQueryKeys.recentTransactions(),
    queryFn: dashboardApi.getRecentTransactions,
  });
