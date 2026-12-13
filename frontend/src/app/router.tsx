import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import { AppShell } from "../components/layout/AppShell";
import { SkeletonBlock } from "../components/ui/SkeletonBlock";

const OverviewPage = lazy(() =>
  import("../pages/OverviewPage").then((m) => ({ default: m.OverviewPage }))
);
const DataStudioPage = lazy(() =>
  import("../pages/DataStudioPage").then((m) => ({ default: m.DataStudioPage }))
);
const DemandIntelligencePage = lazy(() =>
  import("../pages/DemandIntelligencePage").then((m) => ({ default: m.DemandIntelligencePage }))
);
const SimulationLabPage = lazy(() =>
  import("../pages/SimulationLabPage").then((m) => ({ default: m.SimulationLabPage }))
);
const ScenarioComparisonPage = lazy(() =>
  import("../pages/ScenarioComparisonPage").then((m) => ({ default: m.ScenarioComparisonPage }))
);
const DecisionIntelligencePage = lazy(() =>
  import("../pages/DecisionIntelligencePage").then((m) => ({ default: m.DecisionIntelligencePage }))
);
const RevenueGuardPage = lazy(() =>
  import("../pages/RevenueGuardPage").then((m) => ({ default: m.RevenueGuardPage }))
);
const NetworkFlowPage = lazy(() =>
  import("../pages/NetworkFlowPage").then((m) => ({ default: m.NetworkFlowPage }))
);
const ExperimentHistoryPage = lazy(() =>
  import("../pages/ExperimentHistoryPage").then((m) => ({ default: m.ExperimentHistoryPage }))
);
const SettingsPage = lazy(() =>
  import("../pages/SettingsPage").then((m) => ({ default: m.SettingsPage }))
);
const NotFoundPage = lazy(() =>
  import("../pages/NotFoundPage").then((m) => ({ default: m.NotFoundPage }))
);

export function AppRouter() {
  return (
    <BrowserRouter>
      <AppShell>
        <Suspense fallback={<SkeletonBlock className="h-64 w-full" />}>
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
        </Suspense>
      </AppShell>
    </BrowserRouter>
  );
}
