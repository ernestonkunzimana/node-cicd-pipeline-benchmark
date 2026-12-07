import { z } from "zod";
import { formatIsoDate } from "../utils/date";
import { clamp, roundToCents } from "../utils/math";

export const CreateSettlementSchema = z.object({
  referenceCode: z.string().trim().min(4).max(64),
  accountId: z.string().trim().min(3).max(64),
  amount: z.number().positive().max(1_000_000),
  currency: z.enum(["USD", "EUR", "RWF", "KES"])
});

export type CreateSettlementInput = z.infer<typeof CreateSettlementSchema>;

export interface NormalizedSettlement {
  referenceCode: string;
  accountId: string;
  amountCents: number;
  feeCents: number;
  currency: "USD" | "EUR" | "RWF" | "KES";
  valueDate: string;
}

export function calculateProcessingFeeCents(amountCents: number, basisPoints = 45): number {
  const rawFee = Math.round((amountCents * basisPoints) / 10_000);
  return clamp(rawFee, 10, 25_000);
}

export function normalizeSettlementRequest(
  raw: unknown,
  now: Date = new Date()
): NormalizedSettlement {
  const parsed = CreateSettlementSchema.parse(raw);
  const roundedAmount = roundToCents(parsed.amount);
  const amountCents = Math.round(roundedAmount * 100);

  return {
    referenceCode: parsed.referenceCode.toUpperCase(),
    accountId: parsed.accountId.toLowerCase(),
    amountCents,
    feeCents: calculateProcessingFeeCents(amountCents),
    currency: parsed.currency,
    valueDate: formatIsoDate(now)
  };
}