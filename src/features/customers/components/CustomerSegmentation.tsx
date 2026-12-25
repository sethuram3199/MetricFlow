import { Box, Card, CardContent, Stack, Typography, useTheme } from "@mui/material";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { customerTypeData, customerSegmentData } from "../data/customerSegmentationData";

interface CustomerSegmentationProps {
  customerTypes: typeof customerTypeData;
  customerSegments: typeof customerSegmentData;
}
const CustomerSegmentation = ({ customerTypes, customerSegments }: CustomerSegmentationProps) => {
  const theme = useTheme();

  const colors = [
    theme.palette.primary.main,
    theme.palette.success.main,
    theme.palette.warning.main,
    theme.palette.info.main,
  ];

  const tooltipStyle = {
    backgroundColor: theme.palette.background.paper,
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: 8,
  };

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          md: "repeat(2, minmax(0, 1fr))",
        },
        gap: 2,
      }}
    >
      {/* Customer Type Distribution */}
      <Card>
        <CardContent>
          <Stack spacing={1}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Customer Type Distribution
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Breakdown of new and returning customers.
            </Typography>

            <Box sx={{ width: "100%", height: 280 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={customerTypes}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={100}
                    paddingAngle={4}
                  >
                    {customerTypes.map((entry, index) => (
                      <Cell key={entry.name} fill={colors[index]} />
                    ))}
                  </Pie>

                  <Tooltip contentStyle={tooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
            </Box>

            <Stack spacing={1}>
              {customerTypes.map((item, index) => (
                <Stack key={item.name} direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
                  <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                    <Box
                      sx={{
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        bgcolor: colors[index],
                      }}
                    />
                    <Typography variant="body2" color="text.secondary">
                      {item.name}
                    </Typography>
                  </Stack>

                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {item.value.toLocaleString("en-IN")}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Stack>
        </CardContent>
      </Card>

      {/* Customer Segments */}
      <Card>
        <CardContent>
          <Stack spacing={1}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Customer Segments
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Customer distribution based on engagement and purchase activity.
            </Typography>

            <Box sx={{ width: "100%", height: 340, mt: 2 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={customerSegments}
                  layout="vertical"
                  margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
                >
                  <CartesianGrid stroke={theme.palette.divider} strokeDasharray="3 3" horizontal={false} />

                  <XAxis
                    type="number"
                    tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <YAxis
                    type="category"
                    dataKey="segment"
                    tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                    width={65}
                  />

                  <Tooltip contentStyle={tooltipStyle} />

                  <Bar dataKey="customers" name="Customers" radius={[0, 6, 6, 0]} barSize={28}>
                    {customerSegments.map((entry, index) => (
                      <Cell key={entry.segment} fill={colors[index]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default CustomerSegmentation;
