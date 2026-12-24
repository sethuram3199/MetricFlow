
import AttachMoneyOutlinedIcon from "@mui/icons-material/AttachMoneyOutlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";

export const kpiMetrics = [
  {
    id: "revenue",
    title: "Total Revenue",
    value: "₹48,295",
    change: 12.8,
    description: "vs previous period",
    icon: AttachMoneyOutlinedIcon,
  },
  {
    id: "orders",
    title: "Total Orders",
    value: "1,248",
    change: 8.2,
    description: "vs previous period",
    icon: ShoppingBagOutlinedIcon,
  },
  {
    id: "customers",
    title: "Total Customers",
    value: "856",
    change: 5.4,
    description: "vs previous period",
    icon: PeopleAltOutlinedIcon,
  },
  {
    id: "average-order-value",
    title: "Average Order Value",
    value: "₹38.70",
    change: 4.3,
    description: "vs previous period",
    icon: ReceiptLongOutlinedIcon,
  },
];
