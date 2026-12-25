import { useQuery } from "@tanstack/react-query";
import { customersApi } from "../api/customersApi";

export const customersQueryKeys = {
  all: ["customers"] as const,

  metrics: () => [...customersQueryKeys.all, "metrics"] as const,

  growth: () => [...customersQueryKeys.all, "growth"] as const,

  segmentation: () =>
    [...customersQueryKeys.all, "segmentation"] as const,

  topCustomers: () =>
    [...customersQueryKeys.all, "top-customers"] as const,
};

export const useCustomerMetrics = () =>
  useQuery({
    queryKey: customersQueryKeys.metrics(),
    queryFn: customersApi.getCustomerMetrics,
  });

export const useCustomerGrowth = () =>
  useQuery({
    queryKey: customersQueryKeys.growth(),
    queryFn: customersApi.getCustomerGrowth,
  });

export const useCustomerSegmentation = () =>
  useQuery({
    queryKey: customersQueryKeys.segmentation(),
    queryFn: customersApi.getCustomerSegmentation,
  });

export const useTopCustomers = () =>
  useQuery({
    queryKey: customersQueryKeys.topCustomers(),
    queryFn: customersApi.getTopCustomers,
  });