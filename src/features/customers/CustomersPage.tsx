import { Box, Stack, Typography } from "@mui/material";
import DashboardToolbar from "../dashboard/components/DashboardToolbar";
import CustomerKpiSection from "./components/CustomerKpiSection";
import CustomerGrowthChart from "./components/CustomerGrowthChart";
import CustomerSegmentation from "./components/CustomerSegmentation";
import TopCustomersTable from "./components/TopCustomersTable";
import {
  useCustomerMetrics,
  useCustomerGrowth,
  useCustomerSegmentation,
  useTopCustomers,
} from "./hooks/useCustomersQueries";
import ErrorState from "../../components/common/ErrorState";
import LoadingState from "../../components/common/LoadingState";

const CustomersPage = () => {
  const metricsQuery = useCustomerMetrics();
  const growthQuery = useCustomerGrowth();
  const segmentationQuery = useCustomerSegmentation();
  const topCustomersQuery = useTopCustomers();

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
              Customer Analytics
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Understand customer growth, retention and purchasing behavior.
            </Typography>
          </Box>

          <DashboardToolbar />
        </Box>

        {metricsQuery.isPending ? (
          <LoadingState message="Loading customer metrics..." minHeight={120} />
        ) : metricsQuery.isError ? (
          <ErrorState
            title="Unable to load customer metrics"
            onRetry={() => {
              void metricsQuery.refetch();
            }}
          />
        ) : (
          <CustomerKpiSection metrics={metricsQuery.data ?? []} />
        )}

        {growthQuery.isPending ? (
          <LoadingState message="Loading customer growth..." minHeight={120} />
        ) : growthQuery.isError ? (
          <ErrorState
            title="Unable to load customer growth"
            onRetry={() => {
              void growthQuery.refetch();
            }}
          />
        ) : (
          <CustomerGrowthChart data={growthQuery.data ?? []} />
        )}

        {segmentationQuery.isPending ? (
          <LoadingState message="Loading customer segmentation..." minHeight={120} />
        ) : segmentationQuery.isError ? (
          <ErrorState
            title="Unable to load customer segmentation"
            onRetry={() => {
              void segmentationQuery.refetch();
            }}
          />
        ) : (
          <CustomerSegmentation
            customerTypes={segmentationQuery.data?.customerTypes ?? []}
            customerSegments={segmentationQuery.data?.customerSegments ?? []}
          />
        )}

        {topCustomersQuery.isPending ? (
          <LoadingState message="Loading top customers..." minHeight={120} />
        ) : topCustomersQuery.isError ? (
          <ErrorState
            title="Unable to load top customers"
            onRetry={() => {
              void topCustomersQuery.refetch();
            }}
          />
        ) : (
          <TopCustomersTable customers={topCustomersQuery.data ?? []} />
        )}
      </Stack>
    </Box>
  );
};

export default CustomersPage;
