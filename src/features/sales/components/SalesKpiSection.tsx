import { Box } from "@mui/material";
import MetricCard from "../../dashboard/components/MetricCard";
import { salesMetrics } from "../data/salesMetrics";
import {
  AttachMoneyOutlined,
  AccountBalanceWalletOutlined,
  DiscountOutlined,
  CurrencyExchangeOutlined,
} from "@mui/icons-material";

interface KpiSectionProps {
  metrics: typeof salesMetrics;
}

const icons = {
  "gross-sales": AttachMoneyOutlined,
  "net-sales": AccountBalanceWalletOutlined,
  "total-discounts": DiscountOutlined,
  refunds: CurrencyExchangeOutlined,
};

const SalesKpiSection = ({ metrics }: KpiSectionProps) => {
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
        <MetricCard key={metric.id} {...metric} icon={icons[metric.id as keyof typeof icons]} />
      ))}
    </Box>
  );
};

export default SalesKpiSection;
