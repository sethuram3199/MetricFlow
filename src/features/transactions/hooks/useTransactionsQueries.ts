import { useQuery } from "@tanstack/react-query";
import { transactionsApi } from "../api/transactionsApi";

export const transactionsQueryKeys = {
  all: ["transactions"] as const,

  metrics: () => [...transactionsQueryKeys.all, "metrics"] as const,

  list: () => [...transactionsQueryKeys.all, "list"] as const,
};

export const useTransactionMetrics = () =>
  useQuery({
    queryKey: transactionsQueryKeys.metrics(),
    queryFn: transactionsApi.getTransactionMetrics,
  });

export const useTransactions = () =>
  useQuery({
    queryKey: transactionsQueryKeys.list(),
    queryFn: transactionsApi.getTransactions,
  });
