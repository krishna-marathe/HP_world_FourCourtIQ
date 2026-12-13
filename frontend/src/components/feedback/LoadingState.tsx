import { RefreshCw } from "lucide-react";

interface LoadingStateProps {
  message?: string;
}

export function LoadingState({ message = "Loading..." }: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-center gap-3 rounded-xl border border-border bg-surface p-6 text-text-secondary"
    >
      <RefreshCw className="h-5 w-5 animate-spin text-primary" aria-hidden="true" />
      <span className="text-sm">{message}</span>
    </div>
  );
}
