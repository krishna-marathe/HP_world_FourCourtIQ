import fs from "node:fs";
import path from "node:path";

import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "compact-1024", width: 1024, height: 768 },
  { name: "laptop-1280", width: 1280, height: 800 },
  { name: "desktop-1440", width: 1440, height: 900 },
  { name: "large-1920", width: 1920, height: 1080 },
];

const ALL_ROUTES = [
  { slug: "01-overview", link: "Overview", heading: "Overview" },
  { slug: "02-data-studio", link: "Data Studio", heading: "Data Studio" },
  { slug: "03-demand-intelligence", link: "Demand Intelligence", heading: "Demand Intelligence" },
  { slug: "04-simulation-lab", link: "Simulation Lab", heading: "Simulation Lab" },
  { slug: "05-scenario-comparison", link: "Scenario Comparison", heading: "Scenario Comparison" },
  { slug: "06-decision-intelligence", link: "Decision Intelligence", heading: "Decision Intelligence" },
  { slug: "07-revenueguard", link: "RevenueGuard", heading: "RevenueGuard" },
  { slug: "08-networkflow", link: "NetworkFlow Lite", heading: "NetworkFlow Lite" },
  { slug: "09-experiment-history", link: "Experiment History", heading: "Experiment History" },
  { slug: "10-settings", link: "Settings", heading: "Settings" },
];

test("V4 full 10-module workflow, PV-002 usability, dual-theme screenshots, axe a11y, and 6 viewports", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const pv002Start = Date.now();
  await page.goto("/");
  await expect(page.getByText("HP ForecourtIQ").first()).toBeVisible({ timeout: 15_000 });
  await expect(page.getByText("Connected")).toBeVisible({ timeout: 15_000 });
  const pv002DurationMs = Date.now() - pv002Start;
  const pv002Out = path.resolve("../quality/evidence/product-completion-v4/pv002_ui_usability.json");
  fs.mkdirSync(path.dirname(pv002Out), { recursive: true });
  fs.writeFileSync(
    pv002Out,
    JSON.stringify({ pv002_initial_usability_ms: pv002DurationMs, threshold_ms: 3000 }, null, 2),
    "utf-8"
  );

  // 1. Seed data through real UI workflow (Dark theme)
  await page.getByRole("link", { name: "Data Studio", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Data Studio" })).toBeVisible();
  await page.getByRole("button", { name: "Generate Synthetic Dataset" }).click();
  await expect(page.getByText(/Observations/i).first()).toBeVisible({ timeout: 15_000 });

  await page.getByRole("link", { name: "Demand Intelligence", exact: true }).click();
  await page.getByRole("button", { name: "Run Forecast & Evaluation" }).click();
  await expect(
    page.getByRole("heading", { name: /Chronological Rolling-Origin Evaluation/i })
  ).toBeVisible({ timeout: 15_000 });

  await page.getByRole("link", { name: "Simulation Lab", exact: true }).click();
  await page.getByRole("button", { name: "Create & Execute Experiment" }).click();
  await expect(page.getByText("Median waiting time").first()).toBeVisible({ timeout: 20_000 });

  await page.getByRole("link", { name: "Decision Intelligence", exact: true }).click();
  await page.getByRole("button", { name: "Generate Advisory Recommendation" }).click();
  await expect(page.getByText(/Scenario Eligibility Checks/i)).toBeVisible({ timeout: 15_000 });

  await page.getByRole("link", { name: "RevenueGuard", exact: true }).click();
  await page.getByPlaceholder("e.g., 150.00").fill("150.00");
  await page.getByRole("button", { name: "Calculate Illustrative Estimate" }).click();
  await expect(page.getByText(/Persisted Illustrative Calculations/i)).toBeVisible({
    timeout: 15_000,
  });

  await page.getByRole("link", { name: "NetworkFlow Lite", exact: true }).click();
  await page.getByRole("button", { name: "Add Anonymous Benchmark" }).click();
  await expect(page.getByText(/Registered Benchmark Summaries/i)).toBeVisible({ timeout: 15_000 });

  // 2. Capture all 10 routes in DARK theme + axe check
  await page.getByRole("button", { name: "Dark", exact: true }).click();
  for (const r of ALL_ROUTES) {
    await page.getByRole("link", { name: r.link, exact: true }).click();
    await expect(page.getByRole("heading", { name: r.heading })).toBeVisible();
    await page.waitForTimeout(250);
    await page.screenshot({
      path: `../quality/evidence/product-completion-v4/screenshots/dark/${r.slug}.png`,
      fullPage: true,
    });
  }
  const axeDark = await new AxeBuilder({ page }).analyze();
  expect(axeDark.violations.filter((v) => v.impact === "critical" || v.impact === "serious")).toEqual(
    []
  );

  // 3. Switch to LIGHT theme, verify persistence across reload, capture all 10 routes + axe check
  await page.getByRole("banner").getByRole("button", { name: "Light", exact: true }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

  for (const r of ALL_ROUTES) {
    await page.getByRole("link", { name: r.link, exact: true }).click();
    await expect(page.getByRole("heading", { name: r.heading })).toBeVisible();
    await page.waitForTimeout(250);
    await page.screenshot({
      path: `../quality/evidence/product-completion-v4/screenshots/light/${r.slug}.png`,
      fullPage: true,
    });
  }
  const axeLight = await new AxeBuilder({ page }).analyze();
  expect(
    axeLight.violations.filter((v) => v.impact === "critical" || v.impact === "serious")
  ).toEqual([]);

  // 4. Verify all 6 responsive viewports & capture responsive screenshots
  await page.getByRole("link", { name: "Overview", exact: true }).click();
  for (const vp of VIEWPORTS) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.waitForTimeout(300);
    const overflowDetails = await page.evaluate(() => {
      const vw = window.innerWidth;
      const offenders: string[] = [];
      if (document.documentElement.scrollWidth > vw + 1) {
        document.querySelectorAll("*").forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.right > vw + 1 && offenders.length < 5) {
            offenders.push(`${el.tagName}.${el.className}(right=${Math.round(r.right)})`);
          }
        });
      }
      return { hasOverflow: document.documentElement.scrollWidth > vw + 1, offenders };
    });
    expect(
      overflowDetails.hasOverflow,
      `Horizontal overflow at ${vp.name}: ${overflowDetails.offenders.join(", ")}`
    ).toBe(false);
    if (vp.width === 390 || vp.width === 768 || vp.width === 1280) {
      await page.screenshot({
        path: `../quality/evidence/product-completion-v4/screenshots/responsive/${vp.name}.png`,
        fullPage: true,
      });
    }
  }
});
