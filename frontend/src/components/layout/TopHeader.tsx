import { useQuery } from "@tanstack/react-query";
import { Menu, PanelLeftClose, PanelLeftOpen, ShieldCheck } from "lucide-react";

import { fetchApplicationInfo, fetchHealth } from "../../api/contracts/platform";
import { useWorkspace } from "../../context/WorkspaceContext";
import { StatusIndicator } from "../feedback/StatusIndicator";

interface TopHeaderProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  onOpenMobile: () => void;
}

export function TopHeader({ collapsed, onToggleCollapse, onOpenMobile }: TopHeaderProps) {
  const { selectedDatasetVersionId, selectedRunId } = useWorkspace();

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

  const statusTone = healthQuery.isLoading
    ? "info"
    : healthQuery.isError || healthQuery.data?.status === "UNAVAILABLE"
      ? "error"
      : healthQuery.data?.status === "DEGRADED"
        ? "warning"
        : "success";

  const statusLabel = healthQuery.isLoading
    ? "Checking connection"
    : healthQuery.isError || healthQuery.data?.status === "UNAVAILABLE"
      ? "Connection unavailable"
      : healthQuery.data?.status === "DEGRADED"
        ? "Degraded"
        : "Connected";

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-border bg-surface/95 px-4 backdrop-blur lg:px-6">
      <div className="flex items-center gap-3">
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
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-text-secondary">
            Intelligent Retail Operations Digital Twin
          </span>
          {infoQuery.data ? (
            <span className="hidden rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-text-muted sm:inline-block">
              v{infoQuery.data.application_version}
            </span>
          ) : null}
        </div>
      </div>

      <div className="flex items-center gap-3">
        {selectedDatasetVersionId ? (
          <span className="hidden items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-text-secondary md:inline-flex">
            Dataset: {selectedDatasetVersionId.slice(0, 8)}
          </span>
        ) : null}
        {selectedRunId ? (
          <span className="hidden items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-text-secondary md:inline-flex">
            Run: {selectedRunId.slice(0, 8)}
          </span>
        ) : null}
        <span className="hidden items-center gap-1 text-[11px] text-text-muted sm:inline-flex">
          <ShieldCheck className="h-3.5 w-3.5 text-info" aria-hidden="true" />
          Offline Advisory
        </span>
        <StatusIndicator label={statusLabel} tone={statusTone} />
      </div>
    </header>
  );
}
