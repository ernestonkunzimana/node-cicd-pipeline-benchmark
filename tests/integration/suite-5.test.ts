import { resolvePoolConfig } from "../../src/db/poolConfig";
import { buildHealthPayload } from "../../src/api/health";

describe("Integration suite 5 (DB & service readiness)", () => {
  test("integration check 41 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("3");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(615);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 42 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("4");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(630);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 43 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("5");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(645);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 44 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("6");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(660);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 45 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("7");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(675);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 46 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("8");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(690);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 47 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("9");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(705);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 48 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("10");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(720);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 49 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("11");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(735);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 50 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("12");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(750);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
});
