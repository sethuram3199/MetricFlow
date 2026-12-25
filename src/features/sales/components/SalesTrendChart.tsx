
import {
  Box,
  Card,
  CardContent,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { salesTrendData } from "../data/salesTrendData";

interface SalesTrendChartProps {
  data: typeof salesTrendData;
}
const formatCurrency = (value: number) =>
  `₹${new Intl.NumberFormat("en-IN", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value)}`;

const SalesTrendChart = ({ data }: SalesTrendChartProps) => {
  const theme = useTheme();

  return (
    <Card
      elevation={0}
      sx={{
        border: 1,
        borderColor: "divider",
        borderRadius: 2,
      }}
    >
      <CardContent sx={{ p: 2.5, "&:last-child": { pb: 2.5 } }}>
        <Stack spacing={3}>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Sales Trends
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Revenue and order volume over time
            </Typography>
          </Box>

          <Box sx={{ width: "100%", height: 340 }}>
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={data}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
              >
                <CartesianGrid
                  stroke={theme.palette.divider}
                  strokeDasharray="3 3"
                  vertical={false}
                />

                <XAxis
                  dataKey="date"
                  tick={{ fill: theme.palette.text.secondary, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  interval="preserveStartEnd"
                  minTickGap={25}
                />

                <YAxis
                  yAxisId="revenue"
                  tickFormatter={formatCurrency}
                  tick={{ fill: theme.palette.text.secondary, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={65}
                />

                <YAxis
                  yAxisId="orders"
                  orientation="right"
                  tick={{ fill: theme.palette.text.secondary, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  allowDecimals={false}
                  width={35}
                />

                <Tooltip
                  formatter={(value, name) => {
                    if (name === "Revenue") {
                      return [
                        `₹${Number(value).toLocaleString("en-IN")}`,
                        name,
                      ];
                    }

                    return [Number(value).toLocaleString("en-IN"), name];
                  }}
                  contentStyle={{
                    backgroundColor: theme.palette.background.paper,
                    border: `1px solid ${theme.palette.divider}`,
                    borderRadius: 8,
                    color: theme.palette.text.primary,
                  }}
                  labelStyle={{
                    color: theme.palette.text.secondary,
                  }}
                />

                <Area
                  yAxisId="revenue"
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue"
                  stroke={theme.palette.primary.main}
                  strokeWidth={2.5}
                  fill={theme.palette.primary.main}
                  fillOpacity={0.12}
                />

                <Line
                  yAxisId="orders"
                  type="monotone"
                  dataKey="orders"
                  name="Orders"
                  stroke={theme.palette.success.main}
                  strokeWidth={2.5}
                  dot={false}
                  activeDot={{ r: 5 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default SalesTrendChart;
