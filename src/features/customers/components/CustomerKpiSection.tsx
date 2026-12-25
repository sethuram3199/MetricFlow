import { Box } from "@mui/material";
import {
  GroupsOutlined,
  PersonAddAltOutlined,
  RepeatOutlined,
  LoyaltyOutlined,
} from "@mui/icons-material";
import MetricCard from "../../dashboard/components/MetricCard";
import { customerMetrics } from "../data/customerMetrics";

interface CustomerKpiSectionProps {
  metrics: typeof customerMetrics;
}
const icons = {
  "total-customers": GroupsOutlined,
  "new-customers": PersonAddAltOutlined,
  "returning-customers": RepeatOutlined,
  "customer-retention": LoyaltyOutlined,
};

const CustomerKpiSection = ({ metrics }: CustomerKpiSectionProps  ) => {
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
      {metrics.map((metric) => (
        <MetricCard
          key={metric.id}
          {...metric}
          icon={icons[metric.id as keyof typeof icons]}
        />
      ))}
    </Box>
  );
};

export default CustomerKpiSection;