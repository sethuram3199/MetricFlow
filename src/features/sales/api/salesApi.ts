import { mockRequest } from "../../../mocks/api/mockRequest";
import { salesByCategory, salesByChannel } from "../data/salesBreakdownData";
import { salesMetrics } from "../data/salesMetrics";
import { salesTrendData } from "../data/salesTrendData";
import { topProducts } from "../data/topProducts";

export const SalesApi = {
  getSalesKpiMetrics: () => mockRequest(salesMetrics),

  getSalesTrendChart: () => mockRequest(salesTrendData),

  getSalesBreakdown: () =>
    mockRequest({
      categories: salesByCategory,
      channels: salesByChannel,
    }),

  getSalesTopProductsTable: () => mockRequest(topProducts),
};
