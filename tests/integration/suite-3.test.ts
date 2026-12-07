import { resolvePoolConfig } from "../../src/db/poolConfig";
import { buildHealthPayload } from "../../src/api/health";

describe("Integration suite 3 (DB & service readiness)", () => {
  test("integration check 21 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("3");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(315);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 22 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("4");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(330);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 23 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("5");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(345);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 24 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("6");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(360);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 25 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("7");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(375);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 26 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("8");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(390);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 27 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("9");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(405);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 28 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("10");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(420);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 29 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("11");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(435);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 30 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("12");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(450);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
});
