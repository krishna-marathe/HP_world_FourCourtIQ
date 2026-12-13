interface DataSourceBadgeProps {
  sourceType: "SYNTHETIC" | "APPROVED_AGGREGATE" | string;
}

export function DataSourceBadge({ sourceType }: DataSourceBadgeProps) {
  const isSynthetic = sourceType === "SYNTHETIC";
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium ${
        isSynthetic
          ? "border-warning/40 bg-warning/10 text-warning"
          : "border-info/40 bg-info/10 text-info"
      }`}
    >
      {isSynthetic ? "Synthetic Dataset" : "Approved Aggregate"}
    </span>
  );
}
