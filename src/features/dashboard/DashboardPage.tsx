import { Box, Stack, Typography } from "@mui/material";
import DashboardToolbar from "./components/DashboardToolbar";
import KpiSection from "./components/KpiSection";
import RevenueChart from "./components/RevenueChart";
import OrdersChart from "./components/OrdersChart";
import RecentTransactions from "./components/RecentTransactions";
import {
  useDashboardKpiMetrics,
  useDashboardOrders,
  useDashboardRecentTransactions,
  useDashboardRevenue,
} from "./hooks/useDashboardQueries";
import ErrorState from "../../components/common/ErrorState";
import LoadingState from "../../components/common/LoadingState";

const DashboardPage = () => {
  const kpiQuery = useDashboardKpiMetrics();
  const revenueQuery = useDashboardRevenue();
  const ordersQuery = useDashboardOrders();
  const transactionsQuery = useDashboardRecentTransactions();
  return (
    <Box>
      <Stack spacing={3}>
        {/* Dashboard Header */}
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
            <Typography variant="h5" sx={{ fontWeight: 600 }}>
              Monitor your store's performance and key metrics.
            </Typography>

          </Box>

          <DashboardToolbar />
        </Box>

        {kpiQuery.isPending ? (
          <LoadingState message="Loading metrics..." minHeight={120} />
        ) : kpiQuery.isError ? (
          <ErrorState
            title="Unable to load metrics"
            onRetry={() => {
              void kpiQuery.refetch();
            }}
          />
        ) : (
          <KpiSection metrics={kpiQuery.data ?? []} />
        )}

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              lg: "repeat(2, minmax(0, 1fr))",
            },
            gap: 2,
            alignItems: "stretch",
            "& > *": {
              minWidth: 0,
              minHeight: 412,
            },
          }}
        >
          {revenueQuery.isPending ? (
            <LoadingState message="Loading revenue..." minHeight={380} />
          ) : revenueQuery.isError ? (
            <ErrorState
              title="Unable to load revenue"
              onRetry={() => {
                void revenueQuery.refetch();
              }}
              minHeight={380}
            />
          ) : (
            <RevenueChart data={revenueQuery.data ?? []} />
          )}

          {ordersQuery.isPending ? (
            <LoadingState message="Loading orders..." minHeight={380} />
          ) : ordersQuery.isError ? (
            <ErrorState
              title="Unable to load orders"
              onRetry={() => {
                void ordersQuery.refetch();
              }}
              minHeight={380}
            />
          ) : (
            <OrdersChart data={ordersQuery.data ?? []} />
          )}
        </Box>

        {transactionsQuery.isPending ? (
          <LoadingState message="Loading transactions..." />
        ) : transactionsQuery.isError ? (
          <ErrorState
            title="Unable to load transactions"
            onRetry={() => {
              void transactionsQuery.refetch();
            }}
          />
        ) : (
          <RecentTransactions transactions={transactionsQuery.data ?? []} />
        )}
      </Stack>
    </Box>
  );
};

export default DashboardPage;
