import { Box, Chip, Dialog, DialogContent, DialogTitle, Divider, IconButton, Stack, Typography } from "@mui/material";
import { CloseOutlined } from "@mui/icons-material";
import type { Transaction } from "../types/transaction.types";

interface TransactionDetailsDialogProps {
  transaction: Transaction | null;
  open: boolean;
  onClose: () => void;
}

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

const getStatusColor = (status: Transaction["status"]) => {
  switch (status) {
    case "Success":
      return "success";
    case "Pending":
      return "warning";
    case "Failed":
      return "error";
  }
};

const TransactionDetailsDialog = ({ transaction, open, onClose }: TransactionDetailsDialogProps) => {
  if (!transaction) return null;

  const details = [
    { label: "Transaction ID", value: transaction.id },
    { label: "Order ID", value: transaction.orderId },
    { label: "Customer", value: transaction.customer },
    { label: "Email", value: transaction.email },
    { label: "Payment Method", value: transaction.paymentMethod },
    {
      label: "Date",
      value: new Date(transaction.date).toLocaleString("en-IN"),
    },
    { label: "Amount", value: formatCurrency(transaction.amount) },
  ];

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>
        <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Transaction Details
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {transaction.id}
            </Typography>
          </Box>

          <IconButton onClick={onClose} aria-label="Close transaction details">
            <CloseOutlined />
          </IconButton>
        </Stack>
      </DialogTitle>

      <DialogContent>
        <Stack spacing={2}>
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Transaction Status
            </Typography>

            <Chip
              label={transaction.status}
              color={getStatusColor(transaction.status)}
              variant="outlined"
              size="small"
            />
          </Box>

          <Divider />

          <Stack spacing={2}>
            {details.map((detail) => (
              <Box
                key={detail.label}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 2,
                }}
              >
                <Typography variant="body2" color="text.secondary">
                  {detail.label}
                </Typography>

                <Typography variant="body2" sx={{ fontWeight: 600, textAlign: "right" }}>
                  {detail.value}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Stack>
      </DialogContent>
    </Dialog>
  );
};

export default TransactionDetailsDialog;
