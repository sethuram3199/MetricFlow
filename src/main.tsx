import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import AppThemeProvider from "./app/providers/AppThemeProvider.tsx";
import AppLocalizationProvider from "./app/providers/AppLocalizationProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppLocalizationProvider>
    <AppThemeProvider>
      <App />
    </AppThemeProvider>
    </AppLocalizationProvider>
  </StrictMode>,
);
