import { resolvePoolConfig } from "../../src/db/poolConfig";
import { buildHealthPayload } from "../../src/api/health";

describe("Integration suite 2 (DB & service readiness)", () => {
  test("integration check 11 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("3");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(165);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 12 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("4");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(180);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 13 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("5");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(195);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 14 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("6");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(210);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 15 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("7");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(225);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 16 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("8");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(240);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 17 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("9");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(255);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 18 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("10");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(270);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 19 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("11");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(285);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 20 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("12");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(300);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
});
