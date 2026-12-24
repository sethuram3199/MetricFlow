import { Box, Stack, Typography } from "@mui/material";
import DashboardToolbar from "./components/DashboardToolbar";
import KpiSection from "./components/KpiSection";
import RevenueChart from "./components/RevenueChart";
import OrdersChart from "./components/OrdersChart";
import RecentTransactions from "./components/RecentTransactions";

const DashboardPage = () => {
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
            <Typography variant="h4" sx={{ fontWeight: 600 }}>
              Dashboard
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Monitor your store's performance and key metrics.
            </Typography>
          </Box>

          <DashboardToolbar />
        </Box>


        <KpiSection />

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              lg: "repeat(2, minmax(0, 1fr))",
            },
            gap: 2,
          }}
        >
          <RevenueChart />
          <OrdersChart />
        </Box>

        <RecentTransactions />
      </Stack>
    </Box>
  );
};

export default DashboardPage;
