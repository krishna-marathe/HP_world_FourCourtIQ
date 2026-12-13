import { createContext, ReactNode, useContext, useState } from "react";

interface WorkspaceContextValue {
  selectedDatasetVersionId: string | null;
  setSelectedDatasetVersionId: (id: string | null) => void;
  selectedRunId: string | null;
  setSelectedRunId: (id: string | null) => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | undefined>(undefined);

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

export function useWorkspace(): WorkspaceContextValue {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error("useWorkspace must be used within WorkspaceProvider");
  }
  return ctx;
}
