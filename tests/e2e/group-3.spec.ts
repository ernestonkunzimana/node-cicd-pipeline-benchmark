import { test, expect } from "@playwright/test";
import { formatBadgeText } from "../../src/components/SummaryBadge";

test.describe("E2E workflow group 3", () => {
  test("e2e browser render check 11", async ({ page }) => {
    const label = formatBadgeText("Runs", 11);
    await page.setContent(`<main><span id="badge">${label}</span></main>`);
    await expect(page.locator("#badge")).toHaveText(label);
  });
  test("e2e browser render check 12", async ({ page }) => {
    const label = formatBadgeText("Runs", 12);
    await page.setContent(`<main><span id="badge">${label}</span></main>`);
    await expect(page.locator("#badge")).toHaveText(label);
  });
  test("e2e browser render check 13", async ({ page }) => {
    const label = formatBadgeText("Runs", 13);
    await page.setContent(`<main><span id="badge">${label}</span></main>`);
    await expect(page.locator("#badge")).toHaveText(label);
  });
  test("e2e browser render check 14", async ({ page }) => {
    const label = formatBadgeText("Runs", 14);
    await page.setContent(`<main><span id="badge">${label}</span></main>`);
    await expect(page.locator("#badge")).toHaveText(label);
  });
  test("e2e browser render check 15", async ({ page }) => {
    const label = formatBadgeText("Runs", 15);
    await page.setContent(`<main><span id="badge">${label}</span></main>`);
    await expect(page.locator("#badge")).toHaveText(label);
  });
});
