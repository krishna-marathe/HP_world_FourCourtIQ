import { ThemeProvider } from "../context/ThemeContext";
import { ToastProvider } from "../context/ToastContext";
import { WorkspaceProvider } from "../context/WorkspaceContext";
import { AppProviders } from "./providers";
import { AppRouter } from "./router";

export function App() {
  return (
    <AppProviders>
      <ThemeProvider>
        <ToastProvider>
          <WorkspaceProvider>
            <AppRouter />
          </WorkspaceProvider>
        </ToastProvider>
      </ThemeProvider>
    </AppProviders>
  );
}
