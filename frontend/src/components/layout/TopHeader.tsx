import { useQuery } from "@tanstack/react-query";
import { ChevronRight, Info, Menu, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import { fetchApplicationInfo, fetchHealth } from "../../api/contracts/platform";
import { useWorkspace } from "../../hooks/useAppContexts";
import { formatShortId } from "../../utils/formatters";
import { StatusIndicator } from "../feedback/StatusIndicator";
import { Drawer } from "../ui/Drawer";
import { ThemeSelector } from "../ui/ThemeSelector";

const ROUTE_TITLES: Record<string, { group: string; title: string }> = {
  "/": { group: "Workspace", title: "Overview" },
  "/data-studio": { group: "Workspace", title: "Data Studio" },
  "/demand-intelligence": { group: "Workspace", title: "Demand Intelligence" },
  "/simulation-lab": { group: "Workspace", title: "Simulation Lab" },
  "/scenario-comparison": { group: "Workspace", title: "Scenario Comparison" },
  "/decision-intelligence": { group: "Workspace", title: "Decision Intelligence" },
  "/revenueguard": { group: "Business Intelligence", title: "RevenueGuard" },
  "/networkflow": { group: "Business Intelligence", title: "NetworkFlow Lite" },
  "/experiments": { group: "Management", title: "Experiment History" },
  "/settings": { group: "Management", title: "Settings" },
};

interface TopHeaderProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  onOpenMobile: () => void;
}

export function TopHeader({ collapsed, onToggleCollapse, onOpenMobile }: TopHeaderProps) {
  const { pathname } = useLocation();
  const { selectedDatasetVersionId, selectedRunId } = useWorkspace();
  const [infoOpen, setInfoOpen] = useState(false);

  const healthQuery = useQuery({
    queryKey: ["health"],
    queryFn: fetchHealth,
    refetchInterval: 30_000,
    retry: 1,
  });

  const infoQuery = useQuery({
    queryKey: ["application-info"],
    queryFn: fetchApplicationInfo,
    staleTime: 60_000,
  });

  const routeMeta = ROUTE_TITLES[pathname] ?? { group: "Workspace", title: "Module" };

  const statusTone = healthQuery.isLoading
    ? "info"
    : healthQuery.isError || healthQuery.data?.status === "UNAVAILABLE"
      ? "error"
      : healthQuery.data?.status === "DEGRADED"
        ? "warning"
        : "success";

  const statusLabel = healthQuery.isLoading
    ? "Checking"
    : healthQuery.isError || healthQuery.data?.status === "UNAVAILABLE"
      ? "Backend offline"
      : healthQuery.data?.status === "DEGRADED"
        ? "Degraded"
        : "Connected";

  return (
    <>
      <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border bg-surface/95 px-4 backdrop-blur lg:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobile}
            aria-label="Open navigation menu"
            className="rounded-md p-2 text-text-secondary hover:bg-surface-hover hover:text-text-primary lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden rounded-md p-2 text-text-secondary hover:bg-surface-hover hover:text-text-primary lg:inline-flex"
          >
            {collapsed ? (
              <PanelLeftOpen className="h-5 w-5" />
            ) : (
              <PanelLeftClose className="h-5 w-5" />
            )}
          </button>

          <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-xs">
            <Link to="/" className="hidden text-text-muted hover:text-text-primary sm:inline">
              HP ForecourtIQ
            </Link>
            <ChevronRight
              className="hidden h-3.5 w-3.5 text-text-muted sm:inline"
              aria-hidden="true"
            />
            <span className="hidden text-text-muted md:inline">{routeMeta.group}</span>
            <ChevronRight
              className="hidden h-3.5 w-3.5 text-text-muted md:inline"
              aria-hidden="true"
            />
            <span className="truncate font-semibold text-text-primary">{routeMeta.title}</span>
          </nav>
        </div>

        <div className="flex items-center gap-2.5">
          {selectedDatasetVersionId ? (
            <Link
              to="/data-studio"
              title={`Active Dataset Version: ${selectedDatasetVersionId}`}
              className="hidden items-center gap-1 rounded-md border border-border bg-surface-elevated px-2 py-1 font-mono text-[11px] text-text-secondary hover:text-text-primary xl:inline-flex"
            >
              DS:{formatShortId(selectedDatasetVersionId)}
            </Link>
          ) : null}
          {selectedRunId ? (
            <Link
              to="/scenario-comparison"
              title={`Active Experiment Run: ${selectedRunId}`}
              className="hidden items-center gap-1 rounded-md border border-border bg-surface-elevated px-2 py-1 font-mono text-[11px] text-text-secondary hover:text-text-primary xl:inline-flex"
            >
              Run:{formatShortId(selectedRunId)}
            </Link>
          ) : null}

          <ThemeSelector />
          <StatusIndicator label={statusLabel} tone={statusTone} />

          <button
            type="button"
            onClick={() => setInfoOpen(true)}
            aria-label="Application information"
            title="Application & methodology info"
            className="rounded-md border border-border bg-surface-elevated p-1.5 text-text-secondary hover:bg-surface-hover hover:text-text-primary"
          >
            <Info className="h-4 w-4" />
          </button>
        </div>
      </header>

      <Drawer
        open={infoOpen}
        onClose={() => setInfoOpen(false)}
        title="HP ForecourtIQ — System & Methodology"
        subtitle="Intelligent Retail Operations Digital Twin"
      >
        <div className="space-y-4 text-xs text-text-secondary">
          <div className="rounded-lg border border-border bg-surface-elevated p-3.5">
            <p className="font-semibold text-text-primary">Scope & Governance Boundary</p>
            <p className="mt-1 leading-relaxed">
              Offline decision-support and fictional experimentation software. Operates on synthetic
              or explicitly approved anonymous aggregate datasets. Does not model physical fuel
              equipment or imply official HPCL deployment.
            </p>
          </div>
          {infoQuery.data ? (
            <dl className="space-y-2.5 rounded-lg border border-border bg-surface-elevated p-3.5">
              <div>
                <dt className="text-text-muted">Application Version</dt>
                <dd className="font-mono text-text-primary">
                  {infoQuery.data.application_version} ({infoQuery.data.api_version})
                </dd>
              </div>
              <div>
                <dt className="text-text-muted">Supported Data Schemas</dt>
                <dd className="font-mono text-text-primary">
                  {infoQuery.data.supported_schema_versions.join(", ")}
                </dd>
              </div>
              <div>
                <dt className="text-text-muted">Methodology Versions</dt>
                <dd className="mt-1 space-y-1 font-mono text-text-primary">
                  {Object.entries(infoQuery.data.methodology_versions).map(([k, v]) => (
                    <div key={k} className="flex justify-between">
                      <span className="text-text-muted">{k}</span>
                      <span>v{v}</span>
                    </div>
                  ))}
                </dd>
              </div>
            </dl>
          ) : null}
        </div>
      </Drawer>
    </>
  );
}
