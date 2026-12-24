import { Box, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        gap: 2,
        textAlign: "center",
        px: 2,
      }}
    >
      <Typography variant="h1" color="primary" sx={{ fontWeight: 700 }}>
        404
      </Typography>

      <Typography variant="h4" component="h1">
        Page Not Found
      </Typography>

      <Typography variant="body1" color="text.secondary">
        Sorry, the page you're looking for doesn't exist or may have been moved.
      </Typography>

      <Button variant="contained" color="primary" onClick={() => navigate("/dashboard")}>
        Back to Dashboard
      </Button>
    </Box>
  );
};

export default NotFoundPage;
