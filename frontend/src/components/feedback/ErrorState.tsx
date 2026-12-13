import { CircleAlert } from "lucide-react";

interface ErrorStateProps {
  title?: string;
  message: string;
  code?: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = "Unable to complete request",
  message,
  code,
  onRetry,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="flex flex-col gap-2 rounded-xl border border-error/40 bg-surface p-5 text-text-primary"
    >
      <div className="flex items-center gap-2 text-error">
        <CircleAlert className="h-5 w-5 shrink-0" aria-hidden="true" />
        <h3 className="text-sm font-semibold">{title}</h3>
        {code ? (
          <span className="ml-auto rounded bg-surface-elevated px-2 py-0.5 text-xs font-mono text-text-muted">
            {code}
          </span>
        ) : null}
      </div>
      <p className="text-sm text-text-secondary">{message}</p>
      {onRetry ? (
        <div className="pt-1">
          <button
            type="button"
            onClick={onRetry}
            className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-white hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-primary"
          >
            Retry
          </button>
        </div>
      ) : null}
    </div>
  );
}
