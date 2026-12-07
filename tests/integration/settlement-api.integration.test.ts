import http from "http";
import { AddressInfo } from "net";
import { createApp } from "../../src/api/app";

function requestJson(
  port: number,
  method: string,
  path: string,
  body?: unknown
): Promise<{ status: number; data: Record<string, unknown> }> {
  return new Promise((resolve, reject) => {
    const payload = body ? JSON.stringify(body) : undefined;
    const req = http.request(
      {
        hostname: "127.0.0.1",
        port,
        path,
        method,
        headers: payload
          ? {
              "Content-Type": "application/json",
              "Content-Length": Buffer.byteLength(payload)
            }
          : {}
      },
      (res) => {
        let raw = "";
        res.on("data", (chunk) => (raw += chunk));
        res.on("end", () => {
          resolve({
            status: res.statusCode ?? 500,
            data: raw ? JSON.parse(raw) : {}
          });
        });
      }
    );
    req.on("error", reject);
    if (payload) req.write(payload);
    req.end();
  });
}

describe("Settlement API Integration Suite", () => {
  let server: http.Server;
  let port: number;

  beforeAll(async () => {
    const app = createApp();
    await new Promise<void>((resolve) => {
      server = app.listen(0, "127.0.0.1", () => {
        port = (server.address() as AddressInfo).port;
        resolve();
      });
    });
  });

  afterAll(async () => {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  });

  test("enforces idempotent creation and state transition to SETTLED", async () => {
    const createRes = await requestJson(port, "POST", "/api/v1/settlements", {
      referenceCode: "settle-2026-001",
      accountId: "acct-rw-100",
      amount: 250.75,
      currency: "USD"
    });
    expect(createRes.status).toBe(201);
    expect(createRes.data.idempotent).toBe(false);

    const dupRes = await requestJson(port, "POST", "/api/v1/settlements", {
      referenceCode: "SETTLE-2026-001",
      accountId: "acct-rw-100",
      amount: 250.75,
      currency: "USD"
    });
    expect(dupRes.status).toBe(200);
    expect(dupRes.data.idempotent).toBe(true);

    const settleRes = await requestJson(port, "POST", "/api/v1/settlements/SETTLE-2026-001/settle");
    expect(settleRes.status).toBe(200);
  });

  test("rejects negative or unsupported currency payloads with 400", async () => {
    const badRes = await requestJson(port, "POST", "/api/v1/settlements", {
      referenceCode: "bad-01",
      accountId: "acct-rw-100",
      amount: -50,
      currency: "INVALID"
    });
    expect(badRes.status).toBe(400);
  });
});