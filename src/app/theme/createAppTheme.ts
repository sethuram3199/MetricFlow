import { createTheme } from "@mui/material/styles";

import { tokens } from "./tokens";

export const createAppTheme = (mode: "light" | "dark") => {
  return createTheme({
    palette: {
      mode,
      primary: {
        main: tokens.colors.brand.primary,
      },
      background: {
        default: mode === "light" ? tokens.colors.neutral.gray50 : tokens.colors.neutral.gray900,
        paper: mode === "light" ? tokens.colors.neutral.white : tokens.colors.neutral.gray700,
      },
      text: {
        primary: mode === "light" ? tokens.colors.neutral.gray900 : tokens.colors.neutral.gray50,
        secondary: mode === "light" ? tokens.colors.neutral.gray500 : tokens.colors.neutral.gray400,
      },
      divider: mode === "light" ? tokens.colors.neutral.gray300 : tokens.colors.neutral.gray700,
    },

    components: {
      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
        styleOverrides: {
          root: {
            borderRadius: 8,
            textTransform: "none",
            fontWeight: 600,
          },
        },
      },

      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            boxShadow: "none",
            border: "1px solid",
            borderColor: "divider",
          },
        },
      },

      MuiTextField: {
        defaultProps: {
          size: "small",
        },
      },

      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "divider",
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "text.secondary",
            },
          },
        },
      },

      MuiTableCell: {
        styleOverrides: {
          root: {
            borderBottom: "1px solid",
            borderColor: "divider",
          },
        },
      },
    },
  });
};
