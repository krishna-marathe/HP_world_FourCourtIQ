import { Link } from "react-router-dom";

import { EmptyState } from "../components/feedback/EmptyState";

export function NotFoundPage() {
  return (
    <EmptyState
      title="Page not found"
      description="The requested route does not exist or is not yet enabled in this phase."
      action={
        <Link
          to="/"
          className="inline-block rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-white hover:bg-primary-hover"
        >
          Return to Overview
        </Link>
      }
    />
  );
}
