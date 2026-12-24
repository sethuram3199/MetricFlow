import { Box, Button, Typography } from "@mui/material";
import ErrorOutlineOutlinedIcon from "@mui/icons-material/ErrorOutlineOutlined";

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
  minHeight?: number;
}

const ErrorState = ({
  title = "Something went wrong",
  description = "We couldn't load the data. Please try again.",
  onRetry,
  minHeight = 200,
}: ErrorStateProps) => {
  return (
    <Box
      sx={{
        minHeight,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 1,
        textAlign: "center",
        px: 2,
      }}
    >
      <ErrorOutlineOutlinedIcon sx={{ fontSize: 40, color: "error.main" }} />
      <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {description}
      </Typography>

      {onRetry && (
        <Button variant="outlined" size="small" onClick={onRetry} sx={{ mt: 1 }}>
          Try again
        </Button>
      )}
    </Box>
  );
};

export default ErrorState;
