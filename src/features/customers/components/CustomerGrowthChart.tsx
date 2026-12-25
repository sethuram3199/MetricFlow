import { Box, Card, CardContent, Typography, useTheme } from "@mui/material";
import { CartesianGrid, ComposedChart, Area, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { customerGrowthData } from "../data/customerGrowthData";

interface CustomerGrowthChartProps {
  data: typeof customerGrowthData;
}

const CustomerGrowthChart = ({ data }: CustomerGrowthChartProps) => {
  const theme = useTheme();

  return (
    <Card>
      <CardContent>
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Customer Growth
          </Typography>
          <Typography variant="body2" color="text.secondary">
            New customer acquisition and cumulative customer growth over time.
          </Typography>
        </Box>

        <Box sx={{ width: "100%", height: 340 }}>
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={theme.palette.divider} strokeDasharray="3 3" vertical={false} />

              <XAxis
                dataKey="date"
                tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                yAxisId="customers"
                tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                width={45}
              />

              <YAxis
                yAxisId="total"
                orientation="right"
                tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                width={45}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: theme.palette.background.paper,
                  border: `1px solid ${theme.palette.divider}`,
                  borderRadius: 8,
                }}
              />

              <Area
                yAxisId="customers"
                type="monotone"
                dataKey="newCustomers"
                name="New Customers"
                stroke={theme.palette.primary.main}
                fill={theme.palette.primary.main}
                fillOpacity={0.12}
                strokeWidth={2}
              />

              <Line
                yAxisId="total"
                type="monotone"
                dataKey="totalCustomers"
                name="Total Customers"
                stroke={theme.palette.success.main}
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 5 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  );
};

export default CustomerGrowthChart;
