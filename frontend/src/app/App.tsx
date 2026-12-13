import { WorkspaceProvider } from "../context/WorkspaceContext";
import { AppProviders } from "./providers";
import { AppRouter } from "./router";

export function App() {
  return (
    <AppProviders>
      <WorkspaceProvider>
        <AppRouter />
      </WorkspaceProvider>
    </AppProviders>
  );
}
