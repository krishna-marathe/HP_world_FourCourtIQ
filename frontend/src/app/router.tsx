import { BrowserRouter, Route, Routes } from "react-router-dom";

import { AppShell } from "../components/layout/AppShell";
import { DataStudioPage } from "../pages/DataStudioPage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { OverviewPage } from "../pages/OverviewPage";

export function AppRouter() {
  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          <Route path="/" element={<OverviewPage />} />
          <Route path="/data-studio" element={<DataStudioPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  );
}
