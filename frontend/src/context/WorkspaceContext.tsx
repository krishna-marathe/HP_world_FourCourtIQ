import { ReactNode, useState } from "react";

import { WorkspaceContext } from "./contextInstances";

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [selectedDatasetVersionId, setSelectedDatasetVersionId] = useState<string | null>(null);
  const [selectedRunId, setSelectedRunId] = useState<string | null>(null);

  return (
    <WorkspaceContext.Provider
      value={{
        selectedDatasetVersionId,
        setSelectedDatasetVersionId,
        selectedRunId,
        setSelectedRunId,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}
