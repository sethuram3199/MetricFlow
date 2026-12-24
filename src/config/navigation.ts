import type { ElementType } from "react";
import type { SvgIconProps } from "@mui/material/SvgIcon";

import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";

export interface NavigationItem {
  label: string;
  path: string;
  icon: ElementType<SvgIconProps>;
}

export const navigationConfig: NavigationItem[] = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: DashboardOutlinedIcon,
  },
  {
    label: "Sales",
    path: "/sales",
    icon: BarChartOutlinedIcon,
  },
  {
    label: "Customers",
    path: "/customers",
    icon: PeopleAltOutlinedIcon,
  },
  {
    label: "Transactions",
    path: "/transactions",
    icon: ReceiptLongOutlinedIcon,
  },
];
