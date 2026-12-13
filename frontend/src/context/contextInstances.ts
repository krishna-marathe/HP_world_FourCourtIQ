import { createContext } from "react";

export type ThemePreference = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

export interface ThemeContextValue {
  theme: ThemePreference;
  resolvedTheme: ResolvedTheme;
  setTheme: (next: ThemePreference) => void;
}

export type ToastTone = "success" | "error" | "info";

export interface ToastContextValue {
  notify: (message: string, tone?: ToastTone) => void;
}

export interface WorkspaceContextValue {
  selectedDatasetVersionId: string | null;
  setSelectedDatasetVersionId: (id: string | null) => void;
  selectedRunId: string | null;
  setSelectedRunId: (id: string | null) => void;
}

export const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);
export const ToastContext = createContext<ToastContextValue | undefined>(undefined);
export const WorkspaceContext = createContext<WorkspaceContextValue | undefined>(undefined);
