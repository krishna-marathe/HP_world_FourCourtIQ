import { Info } from "lucide-react";
import { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-xl border border-border bg-surface p-6">
      <div className="flex items-center gap-2 text-text-primary">
        <Info className="h-5 w-5 text-info" aria-hidden="true" />
        <h3 className="text-base font-semibold">{title}</h3>
      </div>
      <p className="text-sm text-text-secondary">{description}</p>
      {action ? <div className="pt-1">{action}</div> : null}
    </div>
  );
}
