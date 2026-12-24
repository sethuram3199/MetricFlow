import { useState } from "react";
import type { MouseEvent } from "react";
import { Box, Button, Divider, Popover, Stack, Typography } from "@mui/material";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import CheckIcon from "@mui/icons-material/Check";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { endOfDay, endOfMonth, format, startOfDay, startOfMonth, subDays, subMonths } from "date-fns";
import type { DateRange, DateRangePreset } from "../types/dateRange.types";

const presets: { label: string; value: DateRangePreset }[] = [
  { label: "Today", value: "today" },
  { label: "Yesterday", value: "yesterday" },
  { label: "Last 7 days", value: "last_7_days" },
  { label: "Last 30 days", value: "last_30_days" },
  { label: "Last 90 days", value: "last_90_days" },
  { label: "This month", value: "this_month" },
  { label: "Last month", value: "last_month" },
];

const getPresetRange = (preset: DateRangePreset): DateRange => {
  const today = new Date();

  switch (preset) {
    case "today":
      return {
        startDate: startOfDay(today),
        endDate: endOfDay(today),
        preset,
      };

    case "yesterday": {
      const yesterday = subDays(today, 1);
      return {
        startDate: startOfDay(yesterday),
        endDate: endOfDay(yesterday),
        preset,
      };
    }

    case "last_7_days":
      return {
        startDate: startOfDay(subDays(today, 6)),
        endDate: endOfDay(today),
        preset,
      };

    case "last_30_days":
      return {
        startDate: startOfDay(subDays(today, 29)),
        endDate: endOfDay(today),
        preset,
      };

    case "last_90_days":
      return {
        startDate: startOfDay(subDays(today, 89)),
        endDate: endOfDay(today),
        preset,
      };

    case "this_month":
      return {
        startDate: startOfDay(startOfMonth(today)),
        endDate: endOfDay(today),
        preset,
      };

    case "last_month": {
      const previousMonth = subMonths(today, 1);
      return {
        startDate: startOfDay(startOfMonth(previousMonth)),
        endDate: endOfDay(endOfMonth(previousMonth)),
        preset,
      };
    }

    default:
      return getPresetRange("last_30_days");
  }
};

const DashboardToolbar = () => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const [dateRange, setDateRange] = useState<DateRange>(() => getPresetRange("last_30_days"));

  const [draftStartDate, setDraftStartDate] = useState<Date | null>(null);
  const [draftEndDate, setDraftEndDate] = useState<Date | null>(null);

  const open = Boolean(anchorEl);

  const handleOpen = (event: MouseEvent<HTMLButtonElement>) => {
    setDraftStartDate(dateRange.startDate);
    setDraftEndDate(dateRange.endDate);
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handlePresetSelect = (preset: DateRangePreset) => {
    setDateRange(getPresetRange(preset));
    handleClose();
  };

  const handleApply = () => {
    if (!draftStartDate || !draftEndDate) return;
    if (draftEndDate < draftStartDate) return;

    setDateRange({
      startDate: startOfDay(draftStartDate),
      endDate: endOfDay(draftEndDate),
      preset: "custom",
    });

    handleClose();
  };

  const displayLabel =
    dateRange.preset === "custom"
      ? `${format(dateRange.startDate, "dd MMM yyyy")} – ${format(dateRange.endDate, "dd MMM yyyy")}`
      : (presets.find((item) => item.value === dateRange.preset)?.label ?? "Last 30 days");

  return (
    <>
      <Button
        variant="outlined"
        onClick={handleOpen}
        aria-label="Select dashboard date range"
        aria-haspopup="dialog"
        aria-expanded={open}
        startIcon={<CalendarMonthOutlinedIcon />}
        endIcon={<KeyboardArrowDownIcon />}
        sx={{
          minHeight: 36,
          px: 1.25,
          py: 0.5,
          borderColor: "divider",
          color: "text.primary",
          bgcolor: "background.paper",
          fontSize: "0.8125rem",
          fontWeight: 600,
          textTransform: "none",
          whiteSpace: "nowrap",
          "&:hover": {
            borderColor: "primary.main",
            bgcolor: "action.hover",
          },
        }}
      >
        {displayLabel}
      </Button>

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
        slotProps={{
          paper: {
            sx: {
              mt: 1,
              width: { xs: "calc(100vw - 32px)", sm: 580 },
              maxWidth: "calc(100vw - 32px)",
              border: 1,
              borderColor: "divider",
              borderRadius: 2,
              boxShadow: 6,
              overflow: "hidden",
            },
          },
        }}
      >
        <Box>
          <Box sx={{ p: 2.5 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
              Select date range
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Choose a preset or define a custom period.
            </Typography>
          </Box>

          <Divider />

          <Stack direction={{ xs: "column", sm: "row" }} sx={{ minHeight: 250 }}>
            <Box
              sx={{
                width: { xs: "100%", sm: 190 },
                p: 2,
                borderRight: { sm: 1 },
                borderBottom: { xs: 1, sm: 0 },
                borderColor: "divider",
              }}
            >
              <Typography variant="overline" color="text.secondary" sx={{ px: 1, display: "block", mb: 1 }}>
                Presets
              </Typography>

              <Stack spacing={0.5}>
                {presets.map((preset) => {
                  const selected = dateRange.preset === preset.value;

                  return (
                    <Button
                      key={preset.value}
                      fullWidth
                      size="small"
                      onClick={() => handlePresetSelect(preset.value)}
                      endIcon={selected ? <CheckIcon fontSize="small" /> : null}
                      sx={{
                        justifyContent: "space-between",
                        px: 1.25,
                        py: 0.8,
                        color: selected ? "primary.main" : "text.secondary",
                        bgcolor: selected ? "action.selected" : "transparent",
                        fontWeight: selected ? 700 : 500,
                        textTransform: "none",
                        "&:hover": {
                          bgcolor: "action.hover",
                        },
                      }}
                    >
                      {preset.label}
                    </Button>
                  );
                })}
              </Stack>
            </Box>

            <Box sx={{ flex: 1, minWidth: 0, p: 2.5 }}>
              <Typography variant="overline" color="text.secondary" sx={{ display: "block", mb: 2 }}>
                Custom range
              </Typography>

              <Stack spacing={2}>
                <DatePicker
                  label="Start date"
                  value={draftStartDate}
                  maxDate={draftEndDate ?? undefined}
                  onChange={setDraftStartDate}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      size: "small",
                    },
                  }}
                />

                <DatePicker
                  label="End date"
                  value={draftEndDate}
                  minDate={draftStartDate ?? undefined}
                  onChange={setDraftEndDate}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      size: "small",
                    },
                  }}
                />

                <Typography variant="caption" color="text.secondary">
                  {draftStartDate && draftEndDate
                    ? `${format(draftStartDate, "dd MMM yyyy")} – ${format(draftEndDate, "dd MMM yyyy")}`
                    : "Select both dates to continue."}
                </Typography>
              </Stack>
            </Box>
          </Stack>

          <Divider />

          <Stack direction="row" sx={{ justifyContent: "flex-end", spacing: 1, p: 2 }}>
            <Button color="inherit" onClick={handleClose} sx={{ textTransform: "none",px:1.5 }}>
              Cancel
            </Button>

            <Button
              variant="contained"
              onClick={handleApply}
              disabled={!draftStartDate || !draftEndDate || draftEndDate < draftStartDate}
              sx={{ textTransform: "none", px: 2.5 }}
            >
              Apply range
            </Button>
          </Stack>
        </Box>
      </Popover>
    </>
  );
};

export default DashboardToolbar;
