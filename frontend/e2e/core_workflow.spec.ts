import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "laptop-1280", width: 1280, height: 800 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

test("full analytical workflow, responsive viewports, and axe accessibility", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("HP ForecourtIQ")).toBeVisible({ timeout: 15_000 });
  await expect(page.getByText("Connected")).toBeVisible({ timeout: 15_000 });
  await page.screenshot({ path: "../quality/evidence/phase-08/01-overview.png", fullPage: true });

  // Accessibility scan on Overview
  const axeOverview = await new AxeBuilder({ page }).analyze();
  const criticalViolations = axeOverview.violations.filter(
    (v) => v.impact === "critical" || v.impact === "serious"
  );
  expect(criticalViolations).toEqual([]);

  // 1. Data Studio: generate synthetic dataset
  await page.getByRole("link", { name: "Data Studio", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Data Studio" })).toBeVisible();
  await page.getByRole("button", { name: "Generate Synthetic Dataset" }).click();
  await expect(page.getByText(/synthetic dataset/i).first()).toBeVisible({ timeout: 15_000 });
  await page.screenshot({ path: "../quality/evidence/phase-08/02-data-studio.png", fullPage: true });

  // 2. Demand Intelligence: run forecast
  await page.getByRole("link", { name: "Demand Intelligence" }).click();
  await expect(page.getByRole("heading", { name: "Demand Intelligence" })).toBeVisible();
  await page.getByRole("button", { name: "Run Forecast & Evaluation" }).click();
  await expect(
    page.getByRole("heading", { name: /Chronological Rolling-Origin Evaluation/i })
  ).toBeVisible({
    timeout: 15_000,
  });
  await page.screenshot({
    path: "../quality/evidence/phase-08/03-demand-intelligence.png",
    fullPage: true,
  });

  // 3. Simulation Lab: create & execute SimPy experiment
  await page.getByRole("link", { name: "Simulation Lab" }).click();
  await expect(page.getByRole("heading", { name: "Simulation Lab" })).toBeVisible();
  await page.getByRole("button", { name: "Create & Execute Experiment" }).click();
  await expect(page.getByText("Median Queue Wait Time").first()).toBeVisible({ timeout: 20_000 });
  await page.screenshot({
    path: "../quality/evidence/phase-08/04-simulation-lab.png",
    fullPage: true,
  });

  // 4. Scenario Comparison
  await page.getByRole("link", { name: "Scenario Comparison" }).click();
  await expect(page.getByRole("heading", { name: "Scenario Comparison" })).toBeVisible();
  await expect(page.getByText(/90th Percentile Wait Time/i)).toBeVisible({ timeout: 15_000 });
  await page.screenshot({
    path: "../quality/evidence/phase-08/05-scenario-comparison.png",
    fullPage: true,
  });

  // 5. Decision Intelligence
  await page.getByRole("link", { name: "Decision Intelligence" }).click();
  await expect(page.getByRole("heading", { name: "Decision Intelligence" })).toBeVisible();
  await page.getByRole("button", { name: "Generate Advisory Recommendation" }).click();
  await expect(page.getByText(/Advisory Outcome:/i)).toBeVisible({ timeout: 15_000 });
  await page.screenshot({
    path: "../quality/evidence/phase-08/06-decision-intelligence.png",
    fullPage: true,
  });

  // 6. RevenueGuard
  await page.getByRole("link", { name: "RevenueGuard" }).click();
  await expect(page.getByRole("heading", { name: "RevenueGuard" })).toBeVisible();
  await page.getByPlaceholder("e.g., 150.00").fill("150.00");
  await page.getByRole("button", { name: "Calculate Illustrative Estimate" }).click();
  await expect(page.getByText(/Persisted Illustrative Calculations/i)).toBeVisible({
    timeout: 15_000,
  });
  await page.screenshot({
    path: "../quality/evidence/phase-08/07-revenueguard.png",
    fullPage: true,
  });

  // Responsive layout overflow check across 390, 768, 1280, 1440 px
  for (const vp of VIEWPORTS) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1
    );
    expect(hasOverflow, `Horizontal overflow at ${vp.name}`).toBe(false);
  }
});
