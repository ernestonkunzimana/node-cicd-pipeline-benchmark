import { clamp, roundToCents } from "../../src/utils/math";
import { formatIsoDate, addDays } from "../../src/utils/date";
import { normalizeLedgerEntry } from "../../src/services/ledgerService";

describe("Unit batch 1", () => {
  test("unit case 1 formats and validates values", () => {
    const val = roundToCents(1 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 1);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-1", amount: val });
    expect(entry.code).toBe("TX-1");
  });
  test("unit case 2 formats and validates values", () => {
    const val = roundToCents(2 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 2);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-2", amount: val });
    expect(entry.code).toBe("TX-2");
  });
  test("unit case 3 formats and validates values", () => {
    const val = roundToCents(3 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 3);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-3", amount: val });
    expect(entry.code).toBe("TX-3");
  });
  test("unit case 4 formats and validates values", () => {
    const val = roundToCents(4 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 4);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-4", amount: val });
    expect(entry.code).toBe("TX-4");
  });
  test("unit case 5 formats and validates values", () => {
    const val = roundToCents(5 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 5);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-5", amount: val });
    expect(entry.code).toBe("TX-5");
  });
  test("unit case 6 formats and validates values", () => {
    const val = roundToCents(6 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 6);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-6", amount: val });
    expect(entry.code).toBe("TX-6");
  });
  test("unit case 7 formats and validates values", () => {
    const val = roundToCents(7 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 7);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-7", amount: val });
    expect(entry.code).toBe("TX-7");
  });
  test("unit case 8 formats and validates values", () => {
    const val = roundToCents(8 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 8);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-8", amount: val });
    expect(entry.code).toBe("TX-8");
  });
  test("unit case 9 formats and validates values", () => {
    const val = roundToCents(9 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 9);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-9", amount: val });
    expect(entry.code).toBe("TX-9");
  });
  test("unit case 10 formats and validates values", () => {
    const val = roundToCents(10 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 10);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-10", amount: val });
    expect(entry.code).toBe("TX-10");
  });
  test("unit case 11 formats and validates values", () => {
    const val = roundToCents(11 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 11);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-11", amount: val });
    expect(entry.code).toBe("TX-11");
  });
  test("unit case 12 formats and validates values", () => {
    const val = roundToCents(12 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 12);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-12", amount: val });
    expect(entry.code).toBe("TX-12");
  });
  test("unit case 13 formats and validates values", () => {
    const val = roundToCents(13 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 13);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-13", amount: val });
    expect(entry.code).toBe("TX-13");
  });
  test("unit case 14 formats and validates values", () => {
    const val = roundToCents(14 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 14);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-14", amount: val });
    expect(entry.code).toBe("TX-14");
  });
  test("unit case 15 formats and validates values", () => {
    const val = roundToCents(15 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 15);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-15", amount: val });
    expect(entry.code).toBe("TX-15");
  });
  test("unit case 16 formats and validates values", () => {
    const val = roundToCents(16 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 16);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-16", amount: val });
    expect(entry.code).toBe("TX-16");
  });
  test("unit case 17 formats and validates values", () => {
    const val = roundToCents(17 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 17);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-17", amount: val });
    expect(entry.code).toBe("TX-17");
  });
  test("unit case 18 formats and validates values", () => {
    const val = roundToCents(18 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 18);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-18", amount: val });
    expect(entry.code).toBe("TX-18");
  });
  test("unit case 19 formats and validates values", () => {
    const val = roundToCents(19 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 19);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-19", amount: val });
    expect(entry.code).toBe("TX-19");
  });
  test("unit case 20 formats and validates values", () => {
    const val = roundToCents(20 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 20);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-20", amount: val });
    expect(entry.code).toBe("TX-20");
  });
  test("unit case 21 formats and validates values", () => {
    const val = roundToCents(21 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 21);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-21", amount: val });
    expect(entry.code).toBe("TX-21");
  });
  test("unit case 22 formats and validates values", () => {
    const val = roundToCents(22 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 22);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-22", amount: val });
    expect(entry.code).toBe("TX-22");
  });
  test("unit case 23 formats and validates values", () => {
    const val = roundToCents(23 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 23);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-23", amount: val });
    expect(entry.code).toBe("TX-23");
  });
  test("unit case 24 formats and validates values", () => {
    const val = roundToCents(24 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 24);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-24", amount: val });
    expect(entry.code).toBe("TX-24");
  });
  test("unit case 25 formats and validates values", () => {
    const val = roundToCents(25 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 25);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-25", amount: val });
    expect(entry.code).toBe("TX-25");
  });
  test("unit case 26 formats and validates values", () => {
    const val = roundToCents(26 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 26);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-26", amount: val });
    expect(entry.code).toBe("TX-26");
  });
  test("unit case 27 formats and validates values", () => {
    const val = roundToCents(27 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 27);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-27", amount: val });
    expect(entry.code).toBe("TX-27");
  });
  test("unit case 28 formats and validates values", () => {
    const val = roundToCents(28 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 28);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-28", amount: val });
    expect(entry.code).toBe("TX-28");
  });
  test("unit case 29 formats and validates values", () => {
    const val = roundToCents(29 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 29);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-29", amount: val });
    expect(entry.code).toBe("TX-29");
  });
  test("unit case 30 formats and validates values", () => {
    const val = roundToCents(30 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 30);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-30", amount: val });
    expect(entry.code).toBe("TX-30");
  });
});
