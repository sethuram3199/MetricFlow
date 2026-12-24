
export type TransactionStatus = "Completed" | "Pending" | "Failed";

export interface RecentTransaction {
  id: string;
  customer: string;
  email: string;
  date: string;
  amount: number;
  status: TransactionStatus;
  paymentMethod: string;
}

export const recentTransactions: RecentTransaction[] = [
  {
    id: "ORD-2026-001",
    customer: "Olivia Rhye",
    email: "olivia@example.com",
    date: "Dec 24, 2026",
    amount: 2499,
    status: "Completed",
    paymentMethod: "Visa •••• 4242",
  },
  {
    id: "ORD-2026-002",
    customer: "Phoenix Baker",
    email: "phoenix@example.com",
    date: "Dec 24, 2026",
    amount: 1899,
    status: "Pending",
    paymentMethod: "UPI",
  },
  {
    id: "ORD-2026-003",
    customer: "Lana Steiner",
    email: "lana@example.com",
    date: "Dec 23, 2026",
    amount: 4599,
    status: "Completed",
    paymentMethod: "Mastercard •••• 5555",
  },
  {
    id: "ORD-2026-004",
    customer: "Demi Wilkinson",
    email: "demi@example.com",
    date: "Dec 23, 2026",
    amount: 999,
    status: "Failed",
    paymentMethod: "UPI",
  },
  {
    id: "ORD-2026-005",
    customer: "Candice Wu",
    email: "candice@example.com",
    date: "Dec 22, 2026",
    amount: 3299,
    status: "Completed",
    paymentMethod: "Visa •••• 1234",
  },
];
