import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import AppThemeProvider from "./app/providers/AppThemeProvider.tsx";
import AppLocalizationProvider from "./app/providers/AppLocalizationProvider.tsx";
import QueryProvider from "./app/providers/QueryProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryProvider>
      <AppLocalizationProvider>
        <AppThemeProvider>
          <App />
        </AppThemeProvider>
      </AppLocalizationProvider>
    </QueryProvider>
  </StrictMode>,
);
