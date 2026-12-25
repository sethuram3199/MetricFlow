import { useQuery } from "@tanstack/react-query";
import { SalesApi } from "../api/salesApi";

export const SalesQueryKeys = {
  all: ["sales"] as const,
  kpiMetrics: () => [...SalesQueryKeys.all, "kpi-metrics"] as const,
  salesTrend: () => [...SalesQueryKeys.all, "sales-trend"] as const,
  salesBreakdown: () => [...SalesQueryKeys.all, "sales-breakdown"] as const,
  topProducts: () => [...SalesQueryKeys.all, "top-products"] as const,
};

export const useSalesKpiMetrics = () =>
  useQuery({
    queryKey: SalesQueryKeys.kpiMetrics(),
    queryFn: SalesApi.getSalesKpiMetrics,
  });

export const useSalesTrend = () =>
  useQuery({
    queryKey: SalesQueryKeys.salesTrend(),
    queryFn: SalesApi.getSalesTrendChart,
  });

export const useSalesBreakdown = () =>
  useQuery({
    queryKey: SalesQueryKeys.salesBreakdown(),
    queryFn: SalesApi.getSalesBreakdown,
  });

export const useTopProducts = () =>
  useQuery({
    queryKey: SalesQueryKeys.topProducts(),
    queryFn: SalesApi.getSalesTopProductsTable,
  });
