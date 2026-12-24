import { Outlet } from "react-router-dom";
import Box from "@mui/material/Box";
import AppSidebar from "./AppSidebar";
import AppHeader from "./AppHeader";
import { useState } from "react";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";

const AppLayout = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <AppSidebar
        collapsed={!isMobile && isSidebarCollapsed}
        mobile={isMobile}
        open={isMobileSidebarOpen}
        onToggleSidebar={() => {
          if (isMobile) {
            setIsMobileSidebarOpen((prev) => !prev);
          } else {
            setIsSidebarCollapsed((prev) => !prev);
          }
        }}
        onClose={() => setIsMobileSidebarOpen(false)}
      />
      <Box component="main" sx={{ flexGrow: 1, minWidth: 0 }}>
        <AppHeader
          mobile={isMobile}
          onToggleSidebar={() => {
            if (isMobile) {
              setIsMobileSidebarOpen((prev) => !prev);
            } else {
              setIsSidebarCollapsed((prev) => !prev);
            }
          }}
        />
        <Box
          sx={{
            flexGrow: 1,
            minWidth: 0,
            p: 3,
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default AppLayout;
