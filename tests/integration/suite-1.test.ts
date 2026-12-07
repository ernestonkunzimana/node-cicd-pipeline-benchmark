import { resolvePoolConfig } from "../../src/db/poolConfig";
import { buildHealthPayload } from "../../src/api/health";

describe("Integration suite 1 (DB & service readiness)", () => {
  test("integration check 1 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("3");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(15);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 2 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("4");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(30);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 3 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("5");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(45);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 4 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("6");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(60);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 5 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("7");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(75);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 6 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("8");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(90);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 7 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("9");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(105);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 8 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("10");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(120);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 9 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("11");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(135);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 10 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("12");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(150);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
});
