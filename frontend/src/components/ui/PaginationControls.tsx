interface PaginationControlsProps {
  page: number;
  totalPages: number;
  totalItems: number;
  onPageChange: (nextPage: number) => void;
}

export function PaginationControls({
  page,
  totalPages,
  totalItems,
  onPageChange,
}: PaginationControlsProps) {
  if (totalPages <= 1) return null;
  return (
    <div className="flex items-center justify-between border-t border-border pt-3 text-xs text-text-secondary">
      <span>
        Page {page} of {totalPages} ({totalItems} items)
      </span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="rounded-md border border-border bg-surface-elevated px-2.5 py-1 disabled:opacity-40 hover:bg-surface-hover"
        >
          Previous
        </button>
        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="rounded-md border border-border bg-surface-elevated px-2.5 py-1 disabled:opacity-40 hover:bg-surface-hover"
        >
          Next
        </button>
      </div>
    </div>
  );
}
