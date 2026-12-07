import { resolvePoolConfig } from "../../src/db/poolConfig";
import { buildHealthPayload } from "../../src/api/health";

describe("Integration suite 4 (DB & service readiness)", () => {
  test("integration check 31 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("3");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(465);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 32 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("4");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(480);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 33 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("5");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(495);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 34 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("6");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(510);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 35 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("7");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(525);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 36 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("8");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(540);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 37 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("9");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(555);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 38 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("10");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(570);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 39 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("11");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(585);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
  test("integration check 40 validates pool & health contract", async () => {
    const cfg = resolvePoolConfig("12");
    expect(cfg.maxConnections).toBeGreaterThan(0);
    const health = buildHealthPayload(600);
    expect(health.status).toBe("ok");
    await new Promise((r) => setTimeout(r, 20));
  });
});
