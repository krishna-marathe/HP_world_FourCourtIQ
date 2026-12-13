import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { FormEvent, useState } from "react";

import { fetchPreferences, updatePreference } from "../api/contracts/extensions";
import { fetchApplicationInfo } from "../api/contracts/platform";
import { PageHeader } from "../components/layout/PageHeader";
import { ThemeSelector } from "../components/ui/ThemeSelector";
import { useTheme } from "../context/ThemeContext";
import { useToast } from "../context/ToastContext";

export function SettingsPage() {
  const queryClient = useQueryClient();
  const { theme, resolvedTheme } = useTheme();
  const { notify } = useToast();
  const [decimalPlaces, setDecimalPlaces] = useState(4);

  const infoQuery = useQuery({
    queryKey: ["application-info"],
    queryFn: fetchApplicationInfo,
  });

  const prefsQuery = useQuery({
    queryKey: ["preferences"],
    queryFn: fetchPreferences,
  });

  const saveMutation = useMutation({
    mutationFn: () => updatePreference("decimal_places", decimalPlaces),
    onSuccess: () => {
      notify("Display precision preference saved.", "success");
      void queryClient.invalidateQueries({ queryKey: ["preferences"] });
    },
  });

  function handleSave(e: FormEvent) {
    e.preventDefault();
    saveMutation.mutate();
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Appearance theme, display formatting preferences, and verified application metadata."
      />

      <section className="space-y-3 rounded-xl border border-border bg-surface p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-text-primary">Appearance & Theme</h2>
        <p className="text-xs text-text-secondary">
          Switch between Light, Dark, and System themes. Current preference:{" "}
          <span className="font-medium capitalize text-text-primary">{theme}</span> (resolved:{" "}
          <span className="font-medium capitalize text-text-primary">{resolvedTheme}</span>).
        </p>
        <ThemeSelector />
      </section>

      <form
        onSubmit={handleSave}
        className="space-y-4 rounded-xl border border-border bg-surface p-5 shadow-sm"
      >
        <h2 className="text-sm font-semibold text-text-primary">Display Formatting</h2>
        <label className="block max-w-xs text-xs text-text-secondary">
          Metric Decimal Places (2â€“6)
          <input
            type="number"
            min={2}
            max={6}
            value={decimalPlaces}
            onChange={(e) => setDecimalPlaces(Number(e.target.value))}
            className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
          />
        </label>
        <button
          type="submit"
          disabled={saveMutation.isPending}
          className="h-10 rounded-md bg-primary px-4 text-sm font-medium text-white hover:bg-primary-hover disabled:opacity-50"
        >
          {saveMutation.isPending ? "Saving..." : "Save Preference"}
        </button>
        {prefsQuery.data?.decimal_places ? (
          <p className="text-xs text-text-muted">
            Persisted backend value: {String(prefsQuery.data.decimal_places.value)}
          </p>
        ) : null}
      </form>

      {infoQuery.data ? (
        <section className="rounded-xl border border-border bg-surface p-5 shadow-sm">
          <h2 className="mb-3 text-sm font-semibold text-text-primary">
            Application & Methodology Metadata
          </h2>
          <dl className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg border border-border bg-surface-elevated p-3">
              <dt className="text-text-muted">Product</dt>
              <dd className="mt-1 font-medium text-text-primary">
                {infoQuery.data.application_name} v{infoQuery.data.application_version}
              </dd>
            </div>
            <div className="rounded-lg border border-border bg-surface-elevated p-3">
              <dt className="text-text-muted">API Version</dt>
              <dd className="mt-1 font-mono text-text-primary">{infoQuery.data.api_version}</dd>
            </div>
            <div className="rounded-lg border border-border bg-surface-elevated p-3">
              <dt className="text-text-muted">Supported Schemas</dt>
              <dd className="mt-1 font-mono text-text-primary">
                {infoQuery.data.supported_schema_versions.join(", ")}
              </dd>
            </div>
          </dl>
        </section>
      ) : null}
    </div>
  );
}
