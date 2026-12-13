import { Check, Copy } from "lucide-react";
import { useState } from "react";

import { useToast } from "../../context/ToastContext";
import { formatShortId } from "../../utils/formatters";

interface CopyableIdProps {
  id: string;
  label?: string;
}

export function CopyableId({ id, label }: CopyableIdProps) {
  const [copied, setCopied] = useState(false);
  const { notify } = useToast();

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(id);
      setCopied(true);
      notify(`Copied ${label ?? "ID"}: ${formatShortId(id)}`, "success");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      notify("Clipboard unavailable", "error");
    }
  }

  return (
    <button
      type="button"
      onClick={() => void handleCopy()}
      title={`Copy full ID: ${id}`}
      className="inline-flex items-center gap-1 rounded border border-border bg-surface-elevated px-1.5 py-0.5 font-mono text-[11px] text-text-secondary hover:bg-surface-hover hover:text-text-primary"
    >
      <span>{label ? `${label}: ` : ""}{formatShortId(id)}</span>
      {copied ? (
        <Check className="h-3 w-3 text-success" aria-hidden="true" />
      ) : (
        <Copy className="h-3 w-3 text-text-muted" aria-hidden="true" />
      )}
    </button>
  );
}
