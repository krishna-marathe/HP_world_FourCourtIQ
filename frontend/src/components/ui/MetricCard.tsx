import { ReactNode } from "react";

interface MetricCardProps {
  label: string;
  value: string | number;
  subtitle?: string;
  icon?: ReactNode;
}

export function MetricCard({ label, value, subtitle, icon }: MetricCardProps) {
  return (
    <div className="rounded-xl border border-border bg-surface p-5 shadow-sm transition-colors hover:border-primary/40">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium uppercase tracking-wide text-text-muted">{label}</p>
        {icon ? <span className="text-info">{icon}</span> : null}
      </div>
      <p className="mt-2 text-3xl font-semibold tracking-tight tabular-nums text-text-primary">
        {value}
      </p>
      {subtitle ? <p className="mt-1 text-xs text-text-secondary">{subtitle}</p> : null}
    </div>
  );
}
