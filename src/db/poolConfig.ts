export interface PoolConfig {
  maxConnections: number;
  idleTimeoutMs: number;
}

export function resolvePoolConfig(envValue?: string): PoolConfig {
  const parsed = Number(envValue ?? "10");
  const maxConnections = Number.isFinite(parsed) && parsed > 0 ? Math.min(parsed, 50) : 10;
  return {
    maxConnections,
    idleTimeoutMs: 10000
  };
}
