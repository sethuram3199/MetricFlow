import { AppBar, Box, IconButton } from "@mui/material";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { navigationConfig } from "../../config/navigation";
import { useLocation } from "react-router-dom";
import ThemeSwitcher from "../../components/common/ThemeSwitcher";
import MenuIcon from "@mui/icons-material/Menu";

interface AppHeaderProps {
  mobile: boolean;
  onToggleSidebar: () => void;
}

const AppHeader = ({ mobile, onToggleSidebar }: AppHeaderProps) => {
  const location = useLocation();

  return (
    <AppBar
      position="static"
      color="inherit"
      elevation={0}
      sx={{
        bgcolor: "background.paper",
        color: "text.primary",
        borderBottom: 1,
        borderColor: "divider",
      }}
    >
      <Toolbar>
        {mobile && (
          <IconButton color="inherit" onClick={onToggleSidebar} aria-label="Open navigation">
            <MenuIcon />
          </IconButton>
        )}

        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          {navigationConfig.find((item) => item.path === location.pathname)?.label || "MetricFlow"}
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center" }}>
          <ThemeSwitcher />
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default AppHeader;
