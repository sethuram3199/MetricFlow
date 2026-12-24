
import type { ReactNode } from "react";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";

interface AppLocalizationProviderProps {
  children: ReactNode;
}

const AppLocalizationProvider = ({
  children,
}: AppLocalizationProviderProps) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      {children}
    </LocalizationProvider>
  );
};

export default AppLocalizationProvider;
