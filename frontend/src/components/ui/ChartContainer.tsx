import { ReactNode } from "react";

import { DataSourceBadge } from "../feedback/DataSourceBadge";

interface ChartContainerProps {
  title: string;
  description?: string;
  unit?: string;
  sourceType?: string;
  limitation?: string;
  actions?: ReactNode;
  children: ReactNode;
}

export function ChartContainer({
  title,
  description,
  unit,
  sourceType,
  limitation,
  actions,
  children,
}: ChartContainerProps) {
  return (
    <section className="min-w-0 overflow-hidden rounded-xl border border-border bg-surface p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-semibold text-text-primary">{title}</h3>
            {unit ? (
              <span className="rounded border border-border bg-surface-elevated px-2 py-0.5 font-mono text-[11px] text-text-secondary">
                Unit: {unit}
              </span>
            ) : null}
            {sourceType ? <DataSourceBadge sourceType={sourceType} /> : null}
          </div>
          {description ? <p className="mt-1 text-xs text-text-secondary">{description}</p> : null}
        </div>
        {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
      </div>

      <div className="w-full min-w-0 overflow-hidden">{children}</div>

      {limitation ? (
        <p className="mt-3 border-t border-border pt-2.5 text-[11px] text-text-muted">
          {limitation}
        </p>
      ) : null}
    </section>
  );
}
