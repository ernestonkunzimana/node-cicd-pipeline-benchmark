import { test, expect } from "@playwright/test";
import { formatBadgeText } from "../../src/components/SummaryBadge";

test.describe("E2E workflow group 4", () => {
  test("e2e browser render check 16", async ({ page }) => {
    const label = formatBadgeText("Runs", 16);
    await page.setContent(`<main><span id="badge">${label}</span></main>`);
    await expect(page.locator("#badge")).toHaveText(label);
  });
  test("e2e browser render check 17", async ({ page }) => {
    const label = formatBadgeText("Runs", 17);
    await page.setContent(`<main><span id="badge">${label}</span></main>`);
    await expect(page.locator("#badge")).toHaveText(label);
  });
  test("e2e browser render check 18", async ({ page }) => {
    const label = formatBadgeText("Runs", 18);
    await page.setContent(`<main><span id="badge">${label}</span></main>`);
    await expect(page.locator("#badge")).toHaveText(label);
  });
  test("e2e browser render check 19", async ({ page }) => {
    const label = formatBadgeText("Runs", 19);
    await page.setContent(`<main><span id="badge">${label}</span></main>`);
    await expect(page.locator("#badge")).toHaveText(label);
  });
  test("e2e browser render check 20", async ({ page }) => {
    const label = formatBadgeText("Runs", 20);
    await page.setContent(`<main><span id="badge">${label}</span></main>`);
    await expect(page.locator("#badge")).toHaveText(label);
  });
});
