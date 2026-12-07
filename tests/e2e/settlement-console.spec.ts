import { test, expect } from "@playwright/test";
import http from "http";
import { AddressInfo } from "net";
import { createApp } from "../../src/api/app";

let server: http.Server;
let baseUrl: string;

test.beforeAll(async () => {
  const app = createApp();
  await new Promise<void>((resolve) => {
    server = app.listen(0, "127.0.0.1", () => {
      const { port } = server.address() as AddressInfo;
      baseUrl = "http://127.0.0.1:" + port;
      resolve();
    });
  });
});

test.afterAll(async () => {
  await new Promise<void>((resolve) => server.close(() => resolve()));
});

test("renders settlement dashboard and updates settled badge after API transition", async ({
  page,
  request
}) => {
  await request.post(baseUrl + "/api/v1/settlements", {
    data: {
      referenceCode: "E2E-TX-9001",
      accountId: "acct-ops-01",
      amount: 1200,
      currency: "RWF"
    }
  });
  await request.post(baseUrl + "/api/v1/settlements/E2E-TX-9001/settle");

  await page.goto(baseUrl + "/dashboard");
  await expect(page.locator("#settled-badge")).toHaveText("Settled: 1");
  await expect(page.locator('tr[data-code="E2E-TX-9001"]')).toContainText("SETTLED");
});