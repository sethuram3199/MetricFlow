import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import AppLayout from "../layout/AppLayout";
import DashboardPage from "../../features/dashboard/DashboardPage";
import SalesPage from "../../features/sales/SalesPage";
import CustomersPage from "../../features/customers/CustomersPage";
import TransactionsPage from "../../features/transactions/TransactionsPage";
import NotFoundPage from "../pages/NotFoundPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: "dashboard",
        element: <DashboardPage />,
      },

      {
        path: "sales",
        element: <SalesPage />,
      },

      {
        path: "customers",
        element: <CustomersPage />,
      },

      {
        path: "transactions",
        element: <TransactionsPage />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);

const AppRouter = () => {
  return <RouterProvider router={router} />;
};

export default AppRouter;
