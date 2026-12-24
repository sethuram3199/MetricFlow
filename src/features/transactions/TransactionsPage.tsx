import { useMemo, useState } from "react";
import { Box, Pagination, Stack, Typography } from "@mui/material";
import DashboardToolbar from "../dashboard/components/DashboardToolbar";
import TransactionKpiSection from "./components/TransactionKpiSection";
import TransactionFilters, { type TransactionFilterValues } from "./components/TransactionFilters";
import TransactionsTable from "./components/TransactionsTable";
import { transactions } from "./data/transactions";

const TransactionsPage = () => {
  const [filters, setFilters] = useState<TransactionFilterValues>({
    search: "",
    status: "All",
    paymentMethod: "All",
  });

  const filteredTransactions = useMemo(() => {
    const searchTerm = filters.search.trim().toLowerCase();

    return transactions.filter((transaction) => {
      const matchesSearch =
        !searchTerm ||
        transaction.id.toLowerCase().includes(searchTerm) ||
        transaction.orderId.toLowerCase().includes(searchTerm) ||
        transaction.customer.toLowerCase().includes(searchTerm) ||
        transaction.email.toLowerCase().includes(searchTerm);

      const matchesStatus = filters.status === "All" || transaction.status === filters.status;

      const matchesPaymentMethod =
        filters.paymentMethod === "All" || transaction.paymentMethod === filters.paymentMethod;

      return matchesSearch && matchesStatus && matchesPaymentMethod;
    });
  }, [filters]);

  const [page, setPage] = useState(1);
  const rowsPerPage = 5;
  const totalPages = Math.ceil(filteredTransactions.length / rowsPerPage);

  const paginatedTransactions = useMemo(() => {
    const startIndex = (page - 1) * rowsPerPage;

    return filteredTransactions.slice(startIndex, startIndex + rowsPerPage);
  }, [filteredTransactions, page]);

  return (
    <Box>
      <Stack spacing={3}>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
            gap: 2,
          }}
        >
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 600 }}>
              Transactions
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Monitor payments, transaction activity and payment statuses.
            </Typography>
          </Box>

          <DashboardToolbar />
        </Box>

        <TransactionKpiSection />

        <TransactionFilters
          onFilterChange={(updatedFilters) => {
            setFilters(updatedFilters);
            setPage(1);
          }}
        />
        <TransactionsTable transactions={paginatedTransactions} />
        {filteredTransactions.length > 0 && (
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", sm: "center" },
              flexDirection: { xs: "column", sm: "row" },
              gap: 2,
            }}
          >
            <Typography variant="body2" color="text.secondary">
              Showing {(page - 1) * rowsPerPage + 1}–{Math.min(page * rowsPerPage, filteredTransactions.length)} of{" "}
              {filteredTransactions.length} transactions
            </Typography>

            <Pagination
              count={totalPages}
              page={page}
              onChange={(_, value) => setPage(value)}
              color="primary"
              shape="rounded"
            />
          </Box>
        )}
      </Stack>
    </Box>
  );
};

export default TransactionsPage;
