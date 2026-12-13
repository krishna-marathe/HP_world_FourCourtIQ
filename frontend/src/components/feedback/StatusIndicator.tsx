import { AlertTriangle, CircleAlert, CircleCheck, Info } from "lucide-react";

type IndicatorTone = "success" | "warning" | "error" | "info" | "neutral";

interface StatusIndicatorProps {
  label: string;
  tone?: IndicatorTone;
}

const TONE_MAP: Record<IndicatorTone, string> = {
  success: "border-success/40 bg-success/10 text-success",
  warning: "border-warning/40 bg-warning/10 text-warning",
  error: "border-error/40 bg-error/10 text-error",
  info: "border-info/40 bg-info/10 text-info",
  neutral: "border-border bg-surface-elevated text-text-secondary",
};

export function StatusIndicator({ label, tone = "neutral" }: StatusIndicatorProps) {
  const Icon =
    tone === "success"
      ? CircleCheck
      : tone === "warning"
        ? AlertTriangle
        : tone === "error"
          ? CircleAlert
          : Info;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${TONE_MAP[tone]}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
