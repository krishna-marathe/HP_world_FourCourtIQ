import { BrowserRouter, Route, Routes } from "react-router-dom";

import { AppShell } from "../components/layout/AppShell";
import { DataStudioPage } from "../pages/DataStudioPage";
import { DecisionIntelligencePage } from "../pages/DecisionIntelligencePage";
import { DemandIntelligencePage } from "../pages/DemandIntelligencePage";
import { ExperimentHistoryPage } from "../pages/ExperimentHistoryPage";
import { NetworkFlowPage } from "../pages/NetworkFlowPage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { OverviewPage } from "../pages/OverviewPage";
import { RevenueGuardPage } from "../pages/RevenueGuardPage";
import { ScenarioComparisonPage } from "../pages/ScenarioComparisonPage";
import { SettingsPage } from "../pages/SettingsPage";
import { SimulationLabPage } from "../pages/SimulationLabPage";

export function AppRouter() {
  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          <Route path="/" element={<OverviewPage />} />
          <Route path="/data-studio" element={<DataStudioPage />} />
          <Route path="/demand-intelligence" element={<DemandIntelligencePage />} />
          <Route path="/simulation-lab" element={<SimulationLabPage />} />
          <Route path="/scenario-comparison" element={<ScenarioComparisonPage />} />
          <Route path="/decision-intelligence" element={<DecisionIntelligencePage />} />
          <Route path="/revenueguard" element={<RevenueGuardPage />} />
          <Route path="/networkflow" element={<NetworkFlowPage />} />
          <Route path="/experiments" element={<ExperimentHistoryPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  );
}
