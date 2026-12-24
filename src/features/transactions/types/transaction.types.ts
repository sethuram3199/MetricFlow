export type TransactionStatus =
  | "Success"
  | "Pending"
  | "Failed";

export type PaymentMethod =
  | "Credit Card"
  | "Debit Card"
  | "UPI"
  | "Net Banking"
  | "Wallet";

export interface Transaction {
  id: string;
  orderId: string;
  customer: string;
  email: string;
  date: string;
  paymentMethod: PaymentMethod;
  amount: number;
  status: TransactionStatus;
}