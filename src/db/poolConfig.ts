export interface PoolConfig {
  connectionString: string;
  maxConnections: number;
  idleTimeoutMs: number;
  connectionTimeoutMs: number;
  sslEnabled: boolean;
}

export function resolvePoolConfig(env: NodeJS.ProcessEnv = process.env): PoolConfig {
  const connectionString =
    env.DATABASE_URL ?? "postgresql://postgres:postgres@localhost:5432/settlement_ledger";
  const parsedMax = Number(env.DB_POOL_MAX ?? "12");
  const maxConnections =
    Number.isFinite(parsedMax) && parsedMax >= 2 ? Math.min(parsedMax, 50) : 12;

  return {
    connectionString,
    maxConnections,
    idleTimeoutMs: Number(env.DB_IDLE_TIMEOUT_MS ?? "15000"),
    connectionTimeoutMs: Number(env.DB_CONN_TIMEOUT_MS ?? "5000"),
    sslEnabled: env.DB_SSL === "true"
  };
}