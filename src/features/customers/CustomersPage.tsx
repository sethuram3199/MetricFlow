import { Box, Stack, Typography } from "@mui/material";
import DashboardToolbar from "../dashboard/components/DashboardToolbar";
import CustomerKpiSection from "./components/CustomerKpiSection";
import CustomerGrowthChart from "./components/CustomerGrowthChart";
import CustomerSegmentation from "./components/CustomerSegmentation";
import TopCustomersTable from "./components/TopCustomersTable";

const CustomersPage = () => {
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

        <CustomerKpiSection />

        <CustomerGrowthChart />

        <CustomerSegmentation />

        <TopCustomersTable />
      </Stack>
    </Box>
  );
};

export default CustomersPage;
