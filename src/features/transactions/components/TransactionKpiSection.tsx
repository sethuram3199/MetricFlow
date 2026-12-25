import { Box } from "@mui/material";
import {
  ReceiptLongOutlined,
  CheckCircleOutlineOutlined,
  PendingActionsOutlined,
  ErrorOutlineOutlined,
} from "@mui/icons-material";
import MetricCard from "../../dashboard/components/MetricCard";
import { transactionMetrics } from "../data/transactionMetrics";

interface TransactionKpiSectionProps {
  metrics: typeof transactionMetrics;
}
const icons = {
  "total-transactions": ReceiptLongOutlined,
  "successful-payments": CheckCircleOutlineOutlined,
  "pending-payments": PendingActionsOutlined,
  "failed-payments": ErrorOutlineOutlined,
};

const TransactionKpiSection = ({ metrics }: TransactionKpiSectionProps) => {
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

export default TransactionKpiSection;