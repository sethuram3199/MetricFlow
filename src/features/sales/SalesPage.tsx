import { Box, Stack, Typography } from "@mui/material";
import DashboardToolbar from "../dashboard/components/DashboardToolbar";
import SalesKpiSection from "./components/SalesKpiSection";
import SalesTrendChart from "./components/SalesTrendChart";
import SalesBreakdown from "./components/SalesBreakdown";
import TopProductsTable from "./components/TopProductsTable";

const SalesPage = () => {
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

        <SalesKpiSection />

        <SalesTrendChart />

        <SalesBreakdown />

        <TopProductsTable />
      </Stack>
    </Box>
  );
};

export default SalesPage;
