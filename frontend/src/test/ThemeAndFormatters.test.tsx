import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { ThemeSelector } from "../components/ui/ThemeSelector";
import { ThemeProvider } from "../context/ThemeContext";
import {
  formatFrequencyLabel,
  formatMethodLabel,
  formatMetricLabel,
  formatOutcomeLabel,
  formatUnitLabel,
} from "../utils/formatters";

describe("Formatters", () => {
  it("maps internal codes to user-friendly labels", () => {
    expect(formatMethodLabel("NAIVE_LAST_VALUE")).toBe("Last-value baseline");
    expect(formatMethodLabel("ROLLING_MEAN")).toBe("Rolling average");
    expect(formatMetricLabel("WAIT_P90")).toBe("90th percentile waiting time");
    expect(formatUnitLabel("ABSTRACT_TIME")).toBe("abstract time units");
    expect(formatOutcomeLabel("INCONCLUSIVE")).toBe("Evidence inconclusive");
    expect(formatFrequencyLabel("DAILY")).toBe("Daily");
  });
});

describe("ThemeSelector", () => {
  it("switches between light, dark, and system themes and persists to localStorage", () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(JSON.stringify({ success: true, data: {} }), { status: 200 }))
    );

    render(
      <ThemeProvider>
        <ThemeSelector />
      </ThemeProvider>
    );

    const lightBtn = screen.getByRole("button", { name: /light/i });
    const darkBtn = screen.getByRole("button", { name: /dark/i });
    const systemBtn = screen.getByRole("button", { name: /system/i });

    fireEvent.click(lightBtn);
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    expect(localStorage.getItem("hp_forecourtiq_theme")).toBe("light");

    fireEvent.click(darkBtn);
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    expect(localStorage.getItem("hp_forecourtiq_theme")).toBe("dark");

    fireEvent.click(systemBtn);
    expect(localStorage.getItem("hp_forecourtiq_theme")).toBe("system");

    vi.unstubAllGlobals();
  });
});
