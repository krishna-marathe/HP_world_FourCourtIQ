import {
  BrainCircuit,
  ChartNoAxesCombined,
  Database,
  FlaskConical,
  GitCompareArrows,
  History,
  IndianRupee,
  LayoutDashboard,
  Network,
  Settings,
} from "lucide-react";
import { NavLink } from "react-router-dom";

interface NavItem {
  label: string;
  to: string;
  enabled: boolean;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_GROUPS: { group: string; items: NavItem[] }[] = [
  {
    group: "Workspace",
    items: [
      { label: "Overview", to: "/", enabled: true, icon: LayoutDashboard },
      { label: "Data Studio", to: "/data-studio", enabled: true, icon: Database },
      {
        label: "Demand Intelligence",
        to: "/demand-intelligence",
        enabled: true,
        icon: ChartNoAxesCombined,
      },
      { label: "Simulation Lab", to: "/simulation-lab", enabled: true, icon: FlaskConical },
      {
        label: "Scenario Comparison",
        to: "/scenario-comparison",
        enabled: true,
        icon: GitCompareArrows,
      },
      {
        label: "Decision Intelligence",
        to: "/decision-intelligence",
        enabled: true,
        icon: BrainCircuit,
      },
    ],
  },
  {
    group: "Business Intelligence",
    items: [
      { label: "RevenueGuard", to: "/revenueguard", enabled: true, icon: IndianRupee },
      { label: "NetworkFlow", to: "/networkflow", enabled: true, icon: Network },
    ],
  },
  {
    group: "Management",
    items: [
      { label: "Experiment History", to: "/experiments", enabled: true, icon: History },
      { label: "Settings", to: "/settings", enabled: true, icon: Settings },
    ],
  },
];

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({ collapsed, mobileOpen, onCloseMobile }: SidebarProps) {
  return (
    <aside
      aria-label="Primary navigation"
      className={`fixed inset-y-0 left-0 z-30 flex flex-col border-r border-border bg-sidebar transition-all duration-150 lg:static ${
        collapsed ? "w-[72px]" : "w-[248px]"
      } ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
    >
      <div className="flex h-16 items-center gap-3 border-b border-border px-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">
          IQ
        </div>
        {!collapsed ? (
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-text-primary">HP ForecourtIQ</p>
            <p className="truncate text-[11px] text-text-muted">Predict. Simulate. Optimize.</p>
          </div>
        ) : null}
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {NAV_GROUPS.map((group) => (
          <div key={group.group} className="mb-5">
            {!collapsed ? (
              <p className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                {group.group}
              </p>
            ) : null}
            <ul className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                if (!item.enabled) {
                  return (
                    <li key={item.to}>
                      <span
                        aria-disabled="true"
                        title={`${item.label} (Available in upcoming phase)`}
                        className="flex cursor-not-allowed items-center gap-3 rounded-lg px-2.5 py-2 text-sm text-text-muted/50"
                      >
                        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        {!collapsed ? <span className="truncate">{item.label}</span> : null}
                      </span>
                    </li>
                  );
                }
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      onClick={onCloseMobile}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors ${
                          isActive
                            ? "border border-primary/40 bg-primary/25 text-text-primary"
                            : "text-text-secondary hover:bg-surface-hover hover:text-text-primary"
                        }`
                      }
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {!collapsed ? <span className="truncate">{item.label}</span> : null}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
