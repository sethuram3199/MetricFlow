
import { mockRequest } from "../../../mocks/api/mockRequest";

import { kpiMetrics } from "../data/kpiMetrics";
import { revenueData } from "../data/revenueData";
import { ordersData } from "../data/ordersData";
import { recentTransactions } from "../data/recentTransactions";

export const dashboardApi = {
  getKpiMetrics: () => mockRequest(kpiMetrics),

  getRevenueData: () => mockRequest(revenueData),

  getOrdersData: () => mockRequest(ordersData),

  getRecentTransactions: () => mockRequest(recentTransactions),
};
