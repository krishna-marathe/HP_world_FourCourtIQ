export function SkeletonBlock({ className = "h-24 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-xl border border-border bg-surface-elevated ${className}`}
    />
  );
}
