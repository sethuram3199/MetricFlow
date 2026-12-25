import { Box, Stack, Typography } from "@mui/material";
import DashboardToolbar from "../dashboard/components/DashboardToolbar";
import SalesKpiSection from "./components/SalesKpiSection";
import SalesTrendChart from "./components/SalesTrendChart";
import SalesBreakdown from "./components/SalesBreakdown";
import TopProductsTable from "./components/TopProductsTable";
import { useSalesBreakdown, useSalesKpiMetrics, useSalesTrend, useTopProducts } from "./hooks/useSalesQueries";
import ErrorState from "../../components/common/ErrorState";
import LoadingState from "../../components/common/LoadingState";

const SalesPage = () => {
  const salesKpiQuery = useSalesKpiMetrics();
  const salesTrendQuery = useSalesTrend();
  const salesBreakdownQuery = useSalesBreakdown();
  const topProductsQuery = useTopProducts();

  return (
    <Box>
      <Stack spacing={3}>
        {/* Sales Header */}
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
              Sales Analytics
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Analyze revenue, sales trends and product performance.
            </Typography>
          </Box>

          <DashboardToolbar />
        </Box>

        {salesKpiQuery.isLoading ? (
          <LoadingState message="Loading metrics..." minHeight={120} />
        ) : salesKpiQuery.isError ? (
          <ErrorState
            title="Unable to load metrics"
            onRetry={() => {
              void salesKpiQuery.refetch();
            }}
          />
        ) : (
          <>
            <SalesKpiSection metrics={salesKpiQuery.data ?? []} />
          </>
        )}

        {salesTrendQuery.isLoading ? (
          <LoadingState message="Loading trend data..." minHeight={120} />
        ) : salesTrendQuery.isError ? (
          <ErrorState
            title="Unable to load trend data"
            onRetry={() => {
              void salesTrendQuery.refetch();
            }}
          />
        ) : (
          <SalesTrendChart data={salesTrendQuery.data ?? []} />
        )}

        {salesBreakdownQuery.isLoading ? (
          <LoadingState message="Loading breakdown data..." minHeight={120} />
        ) : salesBreakdownQuery.isError ? (
          <ErrorState
            title="Unable to load breakdown data"
            onRetry={() => {
              void salesBreakdownQuery.refetch();
            }}
          />
        ) : (
          <SalesBreakdown
            categoryData={salesBreakdownQuery.data?.categories ?? []}
            channelData={salesBreakdownQuery.data?.channels ?? []}
          />
        )}

        {topProductsQuery.isLoading ? (
          <LoadingState message="Loading top products..." minHeight={120} />
        ) : topProductsQuery.isError ? (
          <ErrorState
            title="Unable to load top products"
            onRetry={() => {
              void topProductsQuery.refetch();
            }}
          />
        ) : (
          <TopProductsTable products={topProductsQuery.data ?? []} />
        )}
      </Stack>
    </Box>
  );
};

export default SalesPage;
