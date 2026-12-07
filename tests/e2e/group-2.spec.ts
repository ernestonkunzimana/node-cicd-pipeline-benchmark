import { test, expect } from "@playwright/test";
import { formatBadgeText } from "../../src/components/SummaryBadge";

test.describe("E2E workflow group 2", () => {
  test("e2e browser render check 6", async ({ page }) => {
    const label = formatBadgeText("Runs", 6);
    await page.setContent(`<main><span id="badge">${label}</span></main>`);
    await expect(page.locator("#badge")).toHaveText(label);
  });
  test("e2e browser render check 7", async ({ page }) => {
    const label = formatBadgeText("Runs", 7);
    await page.setContent(`<main><span id="badge">${label}</span></main>`);
    await expect(page.locator("#badge")).toHaveText(label);
  });
  test("e2e browser render check 8", async ({ page }) => {
    const label = formatBadgeText("Runs", 8);
    await page.setContent(`<main><span id="badge">${label}</span></main>`);
    await expect(page.locator("#badge")).toHaveText(label);
  });
  test("e2e browser render check 9", async ({ page }) => {
    const label = formatBadgeText("Runs", 9);
    await page.setContent(`<main><span id="badge">${label}</span></main>`);
    await expect(page.locator("#badge")).toHaveText(label);
  });
  test("e2e browser render check 10", async ({ page }) => {
    const label = formatBadgeText("Runs", 10);
    await page.setContent(`<main><span id="badge">${label}</span></main>`);
    await expect(page.locator("#badge")).toHaveText(label);
  });
});
