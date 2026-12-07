import express, { Request, Response } from "express";
import cors from "cors";
import { buildHealthPayload } from "./health";
import { normalizeSettlementRequest } from "../services/ledgerService";
import { formatBadgeText } from "../components/SummaryBadge";

export interface InMemoryEntry {
  referenceCode: string;
  accountId: string;
  amountCents: number;
  feeCents: number;
  currency: string;
  status: "PENDING" | "SETTLED";
  valueDate: string;
}

export function createApp() {
  const app = express();
  const entries = new Map<string, InMemoryEntry>();

  app.use(cors());
  app.use(express.json({ limit: "256kb" }));

  app.get("/health", (_req: Request, res: Response) => {
    res.status(200).json(buildHealthPayload(process.uptime()));
  });

  app.post("/api/v1/settlements", (req: Request, res: Response) => {
    try {
      const normalized = normalizeSettlementRequest(req.body);
      const existing = entries.get(normalized.referenceCode);
      if (existing) {
        return res.status(200).json({ idempotent: true, entry: existing });
      }
      const created: InMemoryEntry = {
        ...normalized,
        status: "PENDING"
      };
      entries.set(created.referenceCode, created);
      return res.status(201).json({ idempotent: false, entry: created });
    } catch (err) {
      return res.status(400).json({
        error: "INVALID_SETTLEMENT_PAYLOAD",
        details: err instanceof Error ? err.message : "Validation error"
      });
    }
  });

  app.post("/api/v1/settlements/:code/settle", (req: Request, res: Response) => {
    const code = String(req.params.code ?? "").toUpperCase();
    const record = entries.get(code);
    if (!record) {
      return res.status(404).json({ error: "SETTLEMENT_NOT_FOUND" });
    }
    record.status = "SETTLED";
    return res.status(200).json({ entry: record });
  });

  app.get("/dashboard", (_req: Request, res: Response) => {
    const list = Array.from(entries.values());
    const settledCount = list.filter((e) => e.status === "SETTLED").length;
    const badge = formatBadgeText("Settled", settledCount);
    const rowsHtml = list
      .map(
        (e) =>
          '<tr data-code="' +
          e.referenceCode +
          '"><td>' +
          e.referenceCode +
          "</td><td>" +
          e.accountId +
          "</td><td>" +
          e.amountCents +
          "</td><td>" +
          e.status +
          "</td></tr>"
      )
      .join("");

    const html = [
      "<!doctype html>",
      '<html lang="en">',
      '<head><meta charset="utf-8"><title>Settlement Ledger Ops</title></head>',
      "<body>",
      "<h1>Settlement Ledger Console</h1>",
      '<span id="settled-badge">' + badge + "</span>",
      "<table><thead><tr><th>Code</th><th>Account</th><th>Cents</th><th>Status</th></tr></thead><tbody>" +
        rowsHtml +
        "</tbody></table>",
      "</body>",
      "</html>"
    ].join("\n");

    res.status(200).type("html").send(html);
  });

  return app;
}