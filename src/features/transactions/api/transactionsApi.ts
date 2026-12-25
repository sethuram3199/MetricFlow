import { mockRequest } from "../../../mocks/api/mockRequest";

import { transactionMetrics } from "../data/transactionMetrics";
import { transactions } from "../data/transactions";

export const transactionsApi = {
  getTransactionMetrics: () => mockRequest(transactionMetrics),

  getTransactions: () => mockRequest(transactions),
};
