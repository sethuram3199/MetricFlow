import { mockRequest } from "../../../mocks/api/mockRequest";

import { customerMetrics } from "../data/customerMetrics";
import { customerGrowthData } from "../data/customerGrowthData";
import {
  customerTypeData,
  customerSegmentData,
} from "../data/customerSegmentationData";
import { topCustomers } from "../data/topCustomers";

export const customersApi = {
  getCustomerMetrics: () => mockRequest(customerMetrics),

  getCustomerGrowth: () => mockRequest(customerGrowthData),

  getCustomerSegmentation: () =>
    mockRequest({
      customerTypes: customerTypeData,
      customerSegments: customerSegmentData,
    }),

  getTopCustomers: () => mockRequest(topCustomers),
};