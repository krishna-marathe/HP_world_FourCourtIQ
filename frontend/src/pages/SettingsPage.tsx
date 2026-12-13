import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { FormEvent, useState } from "react";

import { fetchPreferences, updatePreference } from "../api/contracts/extensions";
import { fetchApplicationInfo } from "../api/contracts/platform";
import { PageHeader } from "../components/layout/PageHeader";

export function SettingsPage() {
  const queryClient = useQueryClient();
  const [decimalPlaces, setDecimalPlaces] = useState(4);
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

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
      setSavedMessage("Display precision preference saved.");
      void queryClient.invalidateQueries({ queryKey: ["preferences"] });
    },
  });

  function handleSave(e: FormEvent) {
    e.preventDefault();
    setSavedMessage(null);
    saveMutation.mutate();
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Local display preferences and verified application metadata."
      />

      {savedMessage ? (
        <div className="rounded-lg border border-success/40 bg-success/10 px-4 py-2 text-sm text-success">
          {savedMessage}
        </div>
      ) : null}

      <form
        onSubmit={handleSave}
        className="space-y-4 rounded-xl border border-border bg-surface p-5"
      >
        <h2 className="text-base font-semibold text-text-primary">Display Formatting</h2>
        <label className="block max-w-xs text-xs text-text-secondary">
          Metric Decimal Places (2–6)
          <input
            type="number"
            min={2}
            max={6}
            value={decimalPlaces}
            onChange={(e) => setDecimalPlaces(Number(e.target.value))}
            className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary"
          />
        </label>
        <button
          type="submit"
          disabled={saveMutation.isPending}
          className="h-10 rounded-md bg-primary px-4 text-sm font-medium text-white hover:bg-primary-hover"
        >
          Save Preference
        </button>
        {prefsQuery.data?.decimal_places ? (
          <p className="text-xs text-text-muted">
            Persisted value: {String(prefsQuery.data.decimal_places.value)}
          </p>
        ) : null}
      </form>

      {infoQuery.data ? (
        <div className="rounded-xl border border-border bg-surface p-5">
          <h2 className="mb-2 text-sm font-semibold text-text-primary">Application Information</h2>
          <pre className="overflow-x-auto rounded-lg bg-background p-3 text-xs text-text-secondary">
            {JSON.stringify(infoQuery.data, null, 2)}
          </pre>
        </div>
      ) : null}
    </div>
  );
}
