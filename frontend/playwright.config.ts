import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: false,
  retries: 0,
  timeout: 60_000,
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:5175",
    trace: "on-first-retry",
  },
  webServer: [
    {
      command:
        "cmd /c \"set DATABASE_URL=sqlite:///../data/storage/forecourtiq_e2e.db&& set CORS_ORIGINS=http://127.0.0.1:5175,http://localhost:5175&& ..\\backend\\.venv\\Scripts\\python.exe -m alembic upgrade head && ..\\backend\\.venv\\Scripts\\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8011\"",
      cwd: "../backend",
      url: "http://127.0.0.1:8011/api/v1/health",
      reuseExistingServer: false,
      timeout: 45_000,
    },
    {
      command: "npm run dev -- --host 127.0.0.1 --port 5175",
      env: {
        VITE_API_BASE_URL: "http://127.0.0.1:8011/api/v1",
      },
      url: "http://127.0.0.1:5175",
      reuseExistingServer: false,
      timeout: 30_000,
    },
  ],
  projects: [
    {
      name: "chrome",
      use: {
        browserName: "chromium",
        channel: "chrome",
      },
    },
  ],
});
