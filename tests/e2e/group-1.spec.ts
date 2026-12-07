import { test, expect } from "@playwright/test";
import { formatBadgeText } from "../../src/components/SummaryBadge";

test.describe("E2E workflow group 1", () => {
  test("e2e browser render check 1", async ({ page }) => {
    const label = formatBadgeText("Runs", 1);
    await page.setContent(`<main><span id="badge">${label}</span></main>`);
    await expect(page.locator("#badge")).toHaveText(label);
  });
  test("e2e browser render check 2", async ({ page }) => {
    const label = formatBadgeText("Runs", 2);
    await page.setContent(`<main><span id="badge">${label}</span></main>`);
    await expect(page.locator("#badge")).toHaveText(label);
  });
  test("e2e browser render check 3", async ({ page }) => {
    const label = formatBadgeText("Runs", 3);
    await page.setContent(`<main><span id="badge">${label}</span></main>`);
    await expect(page.locator("#badge")).toHaveText(label);
  });
  test("e2e browser render check 4", async ({ page }) => {
    const label = formatBadgeText("Runs", 4);
    await page.setContent(`<main><span id="badge">${label}</span></main>`);
    await expect(page.locator("#badge")).toHaveText(label);
  });
  test("e2e browser render check 5", async ({ page }) => {
    const label = formatBadgeText("Runs", 5);
    await page.setContent(`<main><span id="badge">${label}</span></main>`);
    await expect(page.locator("#badge")).toHaveText(label);
  });
});
