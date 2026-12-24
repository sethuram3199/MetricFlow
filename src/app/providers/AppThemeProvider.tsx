import React, { useEffect } from "react";
import { useMemo, useState } from "react";
import { ThemeProvider } from "@mui/material/styles";
import { createAppTheme } from "../theme/createAppTheme";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeContext, type ThemePreference } from "../theme/ThemeContext";

const AppThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [systemPrefersDark, setSystemPrefersDark] = useState(
    () => window.matchMedia("(prefers-color-scheme: dark)").matches,
  );
  const [preference, setPreference] = useState<ThemePreference>(() => {
    const savedPreference = localStorage.getItem("metricflow-theme");

    if (savedPreference === "light" || savedPreference === "dark" || savedPreference === "system") {
      return savedPreference;
    }

    return "system";
  });

  const resolvedMode = preference === "system" ? (systemPrefersDark ? "dark" : "light") : preference;
  const theme = useMemo(() => createAppTheme(resolvedMode), [resolvedMode]);

useEffect(() => {
  console.log("Saving theme preference:", preference);
  localStorage.setItem("metricflow-theme", preference);
}, [preference]);
  
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (event: MediaQueryListEvent) => {
      setSystemPrefersDark(event.matches);
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  const contextValue = useMemo(
    () => ({
      preference,
      resolvedMode,
      setPreference,
    }),
    [preference, resolvedMode],
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
};

export default AppThemeProvider;
