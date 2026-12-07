import { formatIsoDate } from "../utils/date";
import { roundToCents } from "../utils/math";

export interface LedgerEntryInput {
  code: string;
  amount: number;
  createdAt?: Date;
}

export function normalizeLedgerEntry(input: LedgerEntryInput) {
  return {
    code: input.code.trim().toUpperCase(),
    amount: roundToCents(input.amount),
    dateKey: formatIsoDate(input.createdAt ?? new Date("2026-12-07T00:00:00Z"))
  };
}
