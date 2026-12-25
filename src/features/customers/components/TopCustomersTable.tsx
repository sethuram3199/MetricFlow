import {
  Avatar,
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
import { topCustomers } from "../data/topCustomers";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

const getStatusColor = (status: string) => {
  switch (status) {
    case "Loyal":
      return "success";
    case "Active":
      return "info";
    case "At Risk":
      return "warning";
    default:
      return "default";
  }
};

interface TopCustomersTableProps {
  customers: typeof topCustomers;
}

const TopCustomersTable = ({ customers }: TopCustomersTableProps) => {
  return (
    <Card>
      <CardContent>
        <Stack spacing={2}>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Top Customers
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Highest-value customers based on total purchase amount.
            </Typography>
          </Box>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Customer</TableCell>
                  <TableCell align="right">Orders</TableCell>
                  <TableCell align="right">Total Spent</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {customers.map((customer) => (
                  <TableRow key={customer.id} hover>
                    <TableCell>
                      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                        <Avatar
                          sx={{
                            width: 36,
                            height: 36,
                            bgcolor: "action.selected",
                            color: "primary.main",
                            fontSize: "0.8rem",
                            fontWeight: 600,
                          }}
                        >
                          {customer.name
                            .split(" ")
                            .map((part) => part[0])
                            .join("")}
                        </Avatar>

                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {customer.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {customer.email}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>

                    <TableCell align="right">{customer.orders}</TableCell>

                    <TableCell align="right">
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {formatCurrency(customer.totalSpent)}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={customer.status}
                        color={getStatusColor(customer.status)}
                        size="small"
                        variant="outlined"
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default TopCustomersTable;
