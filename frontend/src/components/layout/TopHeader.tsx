import { useQuery } from "@tanstack/react-query";
import { Menu, PanelLeftClose, PanelLeftOpen } from "lucide-react";

import { fetchHealth } from "../../api/contracts/platform";
import { StatusIndicator } from "../feedback/StatusIndicator";

interface TopHeaderProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  onOpenMobile: () => void;
}

export function TopHeader({ collapsed, onToggleCollapse, onOpenMobile }: TopHeaderProps) {
  const healthQuery = useQuery({
    queryKey: ["health"],
    queryFn: fetchHealth,
    refetchInterval: 30_000,
    retry: 1,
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
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-border bg-surface px-4 lg:px-6">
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
        <span className="text-xs font-medium text-text-muted">
          Intelligent Retail Operations Digital Twin
        </span>
      </div>

      <div className="flex items-center gap-3">
        <StatusIndicator label={statusLabel} tone={statusTone} />
      </div>
    </header>
  );
}
