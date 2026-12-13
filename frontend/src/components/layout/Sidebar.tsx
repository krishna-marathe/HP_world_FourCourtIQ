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
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_GROUPS: { group: string; items: NavItem[] }[] = [
  {
    group: "Workspace",
    items: [
      { label: "Overview", to: "/", icon: LayoutDashboard },
      { label: "Data Studio", to: "/data-studio", icon: Database },
      { label: "Demand Intelligence", to: "/demand-intelligence", icon: ChartNoAxesCombined },
      { label: "Simulation Lab", to: "/simulation-lab", icon: FlaskConical },
      { label: "Scenario Comparison", to: "/scenario-comparison", icon: GitCompareArrows },
      { label: "Decision Intelligence", to: "/decision-intelligence", icon: BrainCircuit },
    ],
  },
  {
    group: "Business Intelligence",
    items: [
      { label: "RevenueGuard", to: "/revenueguard", icon: IndianRupee },
      { label: "NetworkFlow Lite", to: "/networkflow", icon: Network },
    ],
  },
  {
    group: "Management",
    items: [
      { label: "Experiment History", to: "/experiments", icon: History },
      { label: "Settings", to: "/settings", icon: Settings },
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
      className={`fixed inset-y-0 left-0 z-30 flex flex-col border-r border-border bg-sidebar transition-all duration-150 lg:sticky lg:top-0 lg:h-screen ${
        collapsed ? "w-[72px]" : "w-[252px]"
      } ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
    >
      <div className="flex h-16 items-center gap-3 border-b border-border px-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white shadow-sm">
          IQ
        </div>
        {!collapsed ? (
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold tracking-tight text-text-primary">
              HP ForecourtIQ
            </p>
            <p className="truncate text-[11px] text-text-muted">Predict. Simulate. Optimize.</p>
          </div>
        ) : null}
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {NAV_GROUPS.map((group) => (
          <div key={group.group} className="mb-5">
            {!collapsed ? (
              <p className="mb-2 px-2.5 text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                {group.group}
              </p>
            ) : null}
            <ul className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === "/"}
                      title={collapsed ? item.label : undefined}
                      onClick={onCloseMobile}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors ${
                          isActive
                            ? "bg-nav-selected-bg text-nav-selected-text shadow-sm"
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

      {!collapsed ? (
        <div className="border-t border-border px-4 py-3 text-[11px] text-text-muted">
          Offline Advisory Twin
        </div>
      ) : null}
    </aside>
  );
}
