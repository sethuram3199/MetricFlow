import { Box, Card, CardContent, Stack, Typography } from "@mui/material";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import type { SvgIconComponent } from "@mui/icons-material";

interface MetricCardProps {
  title: string;
  value: string;
  change: number;
  description: string;
  icon: SvgIconComponent;
}

const MetricCard = ({ title, value, change, description, icon: Icon }: MetricCardProps) => {
  const isPositive = change >= 0;

  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        border: 1,
        borderColor: "divider",
        borderRadius: 2,
      }}
    >
      <CardContent sx={{ p: 2.5, "&:last-child": { pb: 2.5 } }}>
        <Stack spacing={2.5}>
          <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
            <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
              {title}
            </Typography>

            <Box
sx={(theme) => ({
  width: 40,
  height: 40,
  borderRadius: 2,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  bgcolor:
    theme.palette.mode === "dark"
      ? "rgba(99, 102, 241, 0.20)"
      : "rgba(99, 102, 241, 0.10)",
  color:
    theme.palette.mode === "dark"
      ? theme.palette.primary.light
      : theme.palette.primary.main,
})}
            >
              <Icon fontSize="medium" />
            </Box>
          </Stack>

          <Box>
            <Typography variant="h4" sx={{ letterSpacing: "-0.5px", fontWeight: 700 }}>
              {value}
            </Typography>

            <Stack direction="row" spacing={0.75} sx={{ mt: 1, alignItems: "center" }}>
              <Stack
                direction="row"
                spacing={0.25}
                sx={{
                  color: isPositive ? "success.main" : "error.main",
                  bgcolor: isPositive ? "rgba(46, 125, 50, 0.12)" : "rgba(211, 47, 47, 0.12)",
                  borderRadius: 1,
                  px: 0.75,
                  py: 0.25,
                }}
              >
                <TrendingUpRoundedIcon
                  sx={{
                    fontSize: 15,
                    transform: isPositive ? "none" : "rotate(180deg)",
                  }}
                />
                <Typography variant="caption" sx={{ fontWeight: 700 }}>
                  {Math.abs(change)}%
                </Typography>
              </Stack>

              <Typography variant="caption" color="text.secondary">
                {description}
              </Typography>
            </Stack>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default MetricCard;
