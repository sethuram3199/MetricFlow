import { Box } from "@mui/material";
import MetricCard from "./MetricCard";
import { kpiMetrics } from "../data/kpiMetrics";

const KpiSection = () => {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))",
          lg: "repeat(4, minmax(0, 1fr))",
        },
        gap: 2,
      }}
    >
      {kpiMetrics.map((metric) => (
        <MetricCard key={metric.id} {...metric} />
      ))}
    </Box>
  );
};

export default KpiSection;
