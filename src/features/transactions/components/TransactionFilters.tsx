import { useState } from "react";
import {
  Box,
  Button,
  MenuItem,
  TextField,
} from "@mui/material";
import {
  FilterAltOutlined,
  SearchOutlined,
  ClearOutlined,
} from "@mui/icons-material";
import type {
  PaymentMethod,
  TransactionStatus,
} from "../types/transaction.types";

export interface TransactionFilterValues {
  search: string;
  status: TransactionStatus | "All";
  paymentMethod: PaymentMethod | "All";
}

interface TransactionFiltersProps {
  onFilterChange: (filters: TransactionFilterValues) => void;
}

const initialFilters: TransactionFilterValues = {
  search: "",
  status: "All",
  paymentMethod: "All",
};

const TransactionFilters = ({
  onFilterChange,
}: TransactionFiltersProps) => {
  const [filters, setFilters] = useState(initialFilters);

  const updateFilter = (
    key: keyof TransactionFilterValues,
    value: string,
  ) => {
    const updatedFilters = { ...filters, [key]: value };
    setFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };

  const clearFilters = () => {
    setFilters(initialFilters);
    onFilterChange(initialFilters);
  };

  const hasActiveFilters =
    filters.search !== "" ||
    filters.status !== "All" ||
    filters.paymentMethod !== "All";

  return (
<Box
  sx={{
    display: "flex",
    flexDirection: { xs: "column", md: "row" },
    gap: 2,
    alignItems: { xs: "stretch", md: "center" },
  }}
>
      <TextField
        placeholder="Search transactions..."
        size="small"
        value={filters.search}
        onChange={(event) => updateFilter("search", event.target.value)}
        sx={{ flex: 1, minWidth: 200 }}
        slotProps={{
          input: {
            startAdornment: <SearchOutlined fontSize="small" sx={{ mr: 1 }} />,
          },
        }}
      />

      <TextField
        select
        size="small"
        label="Payment Status"
        value={filters.status}
        onChange={(event) => updateFilter("status", event.target.value)}
        sx={{ minWidth: 170 }}
      >
        <MenuItem value="All">All Statuses</MenuItem>
        <MenuItem value="Success">Success</MenuItem>
        <MenuItem value="Pending">Pending</MenuItem>
        <MenuItem value="Failed">Failed</MenuItem>
      </TextField>

      <TextField
        select
        size="small"
        label="Payment Method"
        value={filters.paymentMethod}
        onChange={(event) => updateFilter("paymentMethod", event.target.value)}
        sx={{ minWidth: 170 }}
      >
        <MenuItem value="All">All Methods</MenuItem>
        <MenuItem value="Credit Card">Credit Card</MenuItem>
        <MenuItem value="Debit Card">Debit Card</MenuItem>
        <MenuItem value="UPI">UPI</MenuItem>
        <MenuItem value="Net Banking">Net Banking</MenuItem>
        <MenuItem value="Wallet">Wallet</MenuItem>
      </TextField>

      <Box>
        <Button
          size="small"
          variant="outlined"
          startIcon={
            hasActiveFilters ? <ClearOutlined /> : <FilterAltOutlined />
          }
          onClick={clearFilters}
          disabled={!hasActiveFilters}
          sx={{ whiteSpace: "nowrap", height: 40 }}
        >
          Clear Filters
        </Button>
      </Box>
    </Box>
  );
};

export default TransactionFilters;