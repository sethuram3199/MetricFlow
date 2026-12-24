import {
  Box,
  Card,
  CardContent,
  Chip,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import type { Transaction } from "../types/transaction.types";
import EmptyState from "../../../components/common/EmptyState";
import { useState } from "react";
import TransactionDetailsDialog from "./TransactionDetailsDialog";

interface TransactionsTableProps {
  transactions: Transaction[];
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

const TransactionsTable = ({ transactions }: TransactionsTableProps) => {
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);

  return (
    <>
      <Card>
        <CardContent>
          <Stack spacing={2}>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                All Transactions
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Review and monitor payment activity.
              </Typography>
            </Box>

            {transactions.length === 0 ? (
              <EmptyState title="No transactions found" description="Try changing your search or filters." />
            ) : (
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Transaction ID</TableCell>
                      <TableCell>Customer</TableCell>
                      <TableCell>Date</TableCell>
                      <TableCell>Payment Method</TableCell>
                      <TableCell align="right">Amount</TableCell>
                      <TableCell>Status</TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {transactions.map((transaction) => (
                      <TableRow
                        key={transaction.id}
                        hover
                        onClick={() => setSelectedTransaction(transaction)}
                        sx={{ cursor: "pointer" }}
                      >
                        <TableCell>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {transaction.id}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {transaction.orderId}
                          </Typography>
                        </TableCell>

                        <TableCell>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {transaction.customer}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {transaction.email}
                          </Typography>
                        </TableCell>

                        <TableCell>
                          <Typography variant="body2">
                            {new Date(transaction.date).toLocaleDateString("en-IN", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })}
                          </Typography>
                        </TableCell>

                        <TableCell>{transaction.paymentMethod}</TableCell>

                        <TableCell align="right">
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {formatCurrency(transaction.amount)}
                          </Typography>
                        </TableCell>

                        <TableCell>
                          <Chip
                            label={transaction.status}
                            color={getStatusColor(transaction.status)}
                            size="small"
                            variant="outlined"
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </Stack>
        </CardContent>
      </Card>
      <TransactionDetailsDialog
        transaction={selectedTransaction}
        open={Boolean(selectedTransaction)}
        onClose={() => setSelectedTransaction(null)}
      />
    </>
  );
};

export default TransactionsTable;
