import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { App } from "../app/App";

describe("AppShell and OverviewPage", () => {
  it("renders HP ForecourtIQ navigation and overview heading", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL) => {
        const url = input.toString();
        const payload = url.includes("/health")
          ? {
              status: "HEALTHY",
              database: "AVAILABLE",
              foreign_keys_enabled: true,
              application_version: "0.1.0",
            }
          : url.includes("/application/info")
            ? {
                application_name: "HP ForecourtIQ",
                application_version: "0.1.0",
                api_version: "v1",
                enabled_modules: ["platform"],
                supported_schema_versions: ["aggregate-service-v1"],
                methodology_versions: { forecasting: "1.0.0" },
              }
            : {
                dataset_count: 0,
                selected_dataset: null,
                recent_forecasts: [],
                recent_experiments: [],
                available_recommendations: 0,
              };
        return new Response(
          JSON.stringify({
            success: true,
            data: payload,
            meta: { request_id: "test-1", timestamp: "2026-12-13T00:00:00Z", api_version: "v1" },
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      })
    );

    render(<App />);
    expect(screen.getByText("HP ForecourtIQ")).toBeInTheDocument();
    expect(await screen.findByText("Connected")).toBeInTheDocument();
    expect(await screen.findByText("No datasets imported or generated yet")).toBeInTheDocument();
    vi.unstubAllGlobals();
  });
});
