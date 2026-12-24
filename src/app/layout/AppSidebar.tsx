import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Box from "@mui/material/Box";
import MenuIcon from "@mui/icons-material/Menu";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import { alpha } from "@mui/material/styles";
import { NavLink, useLocation } from "react-router-dom";
import { navigationConfig } from "../../config/navigation";
import { IconButton } from "@mui/material";

interface AppSidebarProps {
  collapsed: boolean;
  mobile: boolean;
  open: boolean;
  onToggleSidebar: () => void;
  onClose: () => void;
}

const AppSidebar = ({ collapsed, mobile, open, onToggleSidebar, onClose }: AppSidebarProps) => {
  const location = useLocation();

  return (
    <Drawer
      variant={mobile ? "temporary" : "permanent"}
      open={mobile ? open : true}
      onClose={onClose}
      sx={{
        width: collapsed ? 72 : 260,
        flexShrink: 0,
        transition: "width 0.2s ease",
        "& .MuiDrawer-paper": {
          width: collapsed ? 72 : 260,
          boxSizing: "border-box",
          overflowX: "hidden",
          transition: "width 0.2s ease",
        },
      }}
    >
      <Box
        sx={{
          height: 72,
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "space-between",
          px: collapsed ? 1 : 2,
        }}
      >
        {!collapsed && <Box sx={{ fontSize: 22, fontWeight: 700, whiteSpace: "nowrap" }}>MetricFlow</Box>}

        <IconButton
          onClick={onToggleSidebar}
          color="inherit"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <MenuIcon /> : <MenuOpenIcon />}
        </IconButton>
      </Box>

      <List sx={{ px: 1.5 }}>
        {navigationConfig.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <ListItemButton
              key={item.path}
              component={NavLink}
              to={item.path}
              onClick={onClose}
              sx={(theme) => ({
                borderRadius: 2,
                mb: 0.5,
                color: isActive ? theme.palette.primary.main : theme.palette.text.secondary,
                justifyContent: collapsed ? "center" : "initial",
                px: collapsed ? 1 : 2,
                backgroundColor: isActive ? alpha(theme.palette.primary.main, 0.12) : "transparent",

                "& .MuiListItemIcon-root": {
                  color: "inherit",
                },

                "&:hover": {
                  backgroundColor: alpha(theme.palette.primary.main, 0.08),
                },
              })}
            >
              <ListItemIcon sx={{ minWidth: collapsed ? 0 : 40, mr: collapsed ? 0 : 1, justifyContent: "center" }}>
                <Icon />
              </ListItemIcon>
              {!collapsed && <ListItemText primary={item.label} />}
            </ListItemButton>
          );
        })}
      </List>
    </Drawer>
  );
};

export default AppSidebar;
