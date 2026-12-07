import { Pool } from "pg";
import { resolvePoolConfig } from "./poolConfig";

export interface LedgerEntryRow {
  id: number;
  reference_code: string;
  account_id: string;
  amount_cents: number;
  currency: string;
  status: "PENDING" | "SETTLED" | "FAILED";
  created_at: Date;
}

export class LedgerRepository {
  private readonly pool: Pool;

  constructor(pool?: Pool) {
    if (pool) {
      this.pool = pool;
    } else {
      const cfg = resolvePoolConfig();
      this.pool = new Pool({
        connectionString: cfg.connectionString,
        max: cfg.maxConnections,
        idleTimeoutMillis: cfg.idleTimeoutMs,
        connectionTimeoutMillis: cfg.connectionTimeoutMs
      });
    }
  }

  async ensureSchema(): Promise<void> {
    await this.pool.query(\
      CREATE TABLE IF NOT EXISTS ledger_entries (
        id SERIAL PRIMARY KEY,
        reference_code VARCHAR(64) UNIQUE NOT NULL,
        account_id VARCHAR(64) NOT NULL,
        amount_cents INTEGER NOT NULL CHECK (amount_cents > 0),
        currency VARCHAR(3) NOT NULL,
        status VARCHAR(16) NOT NULL DEFAULT 'PENDING',
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    \);
  }

  async insertEntry(params: {
    referenceCode: string;
    accountId: string;
    amountCents: number;
    currency: string;
  }): Promise<LedgerEntryRow> {
    const result = await this.pool.query<LedgerEntryRow>(
      \INSERT INTO ledger_entries (reference_code, account_id, amount_cents, currency, status)
       VALUES (, , , , 'PENDING')
       ON CONFLICT (reference_code) DO UPDATE SET reference_code = EXCLUDED.reference_code
       RETURNING *\,
      [params.referenceCode, params.accountId, params.amountCents, params.currency]
    );
    return result.rows[0];
  }

  async settleEntry(referenceCode: string): Promise<LedgerEntryRow | null> {
    const result = await this.pool.query<LedgerEntryRow>(
      \UPDATE ledger_entries
       SET status = 'SETTLED'
       WHERE reference_code =  AND status = 'PENDING'
       RETURNING *\,
      [referenceCode]
    );
    return result.rows[0] ?? null;
  }

  async listRecent(limit = 25): Promise<LedgerEntryRow[]> {
    const result = await this.pool.query<LedgerEntryRow>(
      \SELECT * FROM ledger_entries ORDER BY created_at DESC LIMIT \,
      [limit]
    );
    return result.rows;
  }

  async close(): Promise<void> {
    await this.pool.end();
  }
}