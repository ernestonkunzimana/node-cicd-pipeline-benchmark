import { clamp, roundToCents } from "../../src/utils/math";
import { formatIsoDate, addDays } from "../../src/utils/date";
import { normalizeLedgerEntry } from "../../src/services/ledgerService";

describe("Unit batch 5", () => {
  test("unit case 121 formats and validates values", () => {
    const val = roundToCents(121 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 1);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-121", amount: val });
    expect(entry.code).toBe("TX-121");
  });
  test("unit case 122 formats and validates values", () => {
    const val = roundToCents(122 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 2);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-122", amount: val });
    expect(entry.code).toBe("TX-122");
  });
  test("unit case 123 formats and validates values", () => {
    const val = roundToCents(123 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 3);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-123", amount: val });
    expect(entry.code).toBe("TX-123");
  });
  test("unit case 124 formats and validates values", () => {
    const val = roundToCents(124 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 4);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-124", amount: val });
    expect(entry.code).toBe("TX-124");
  });
  test("unit case 125 formats and validates values", () => {
    const val = roundToCents(125 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 5);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-125", amount: val });
    expect(entry.code).toBe("TX-125");
  });
  test("unit case 126 formats and validates values", () => {
    const val = roundToCents(126 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 6);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-126", amount: val });
    expect(entry.code).toBe("TX-126");
  });
  test("unit case 127 formats and validates values", () => {
    const val = roundToCents(127 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 7);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-127", amount: val });
    expect(entry.code).toBe("TX-127");
  });
  test("unit case 128 formats and validates values", () => {
    const val = roundToCents(128 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 8);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-128", amount: val });
    expect(entry.code).toBe("TX-128");
  });
  test("unit case 129 formats and validates values", () => {
    const val = roundToCents(129 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 9);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-129", amount: val });
    expect(entry.code).toBe("TX-129");
  });
  test("unit case 130 formats and validates values", () => {
    const val = roundToCents(130 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 10);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-130", amount: val });
    expect(entry.code).toBe("TX-130");
  });
  test("unit case 131 formats and validates values", () => {
    const val = roundToCents(131 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 11);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-131", amount: val });
    expect(entry.code).toBe("TX-131");
  });
  test("unit case 132 formats and validates values", () => {
    const val = roundToCents(132 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 12);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-132", amount: val });
    expect(entry.code).toBe("TX-132");
  });
  test("unit case 133 formats and validates values", () => {
    const val = roundToCents(133 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 13);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-133", amount: val });
    expect(entry.code).toBe("TX-133");
  });
  test("unit case 134 formats and validates values", () => {
    const val = roundToCents(134 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 14);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-134", amount: val });
    expect(entry.code).toBe("TX-134");
  });
  test("unit case 135 formats and validates values", () => {
    const val = roundToCents(135 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 15);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-135", amount: val });
    expect(entry.code).toBe("TX-135");
  });
  test("unit case 136 formats and validates values", () => {
    const val = roundToCents(136 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 16);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-136", amount: val });
    expect(entry.code).toBe("TX-136");
  });
  test("unit case 137 formats and validates values", () => {
    const val = roundToCents(137 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 17);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-137", amount: val });
    expect(entry.code).toBe("TX-137");
  });
  test("unit case 138 formats and validates values", () => {
    const val = roundToCents(138 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 18);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-138", amount: val });
    expect(entry.code).toBe("TX-138");
  });
  test("unit case 139 formats and validates values", () => {
    const val = roundToCents(139 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 19);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-139", amount: val });
    expect(entry.code).toBe("TX-139");
  });
  test("unit case 140 formats and validates values", () => {
    const val = roundToCents(140 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 20);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-140", amount: val });
    expect(entry.code).toBe("TX-140");
  });
  test("unit case 141 formats and validates values", () => {
    const val = roundToCents(141 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 21);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-141", amount: val });
    expect(entry.code).toBe("TX-141");
  });
  test("unit case 142 formats and validates values", () => {
    const val = roundToCents(142 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 22);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-142", amount: val });
    expect(entry.code).toBe("TX-142");
  });
  test("unit case 143 formats and validates values", () => {
    const val = roundToCents(143 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 23);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-143", amount: val });
    expect(entry.code).toBe("TX-143");
  });
  test("unit case 144 formats and validates values", () => {
    const val = roundToCents(144 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 24);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-144", amount: val });
    expect(entry.code).toBe("TX-144");
  });
  test("unit case 145 formats and validates values", () => {
    const val = roundToCents(145 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 25);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-145", amount: val });
    expect(entry.code).toBe("TX-145");
  });
  test("unit case 146 formats and validates values", () => {
    const val = roundToCents(146 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 26);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-146", amount: val });
    expect(entry.code).toBe("TX-146");
  });
  test("unit case 147 formats and validates values", () => {
    const val = roundToCents(147 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 27);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-147", amount: val });
    expect(entry.code).toBe("TX-147");
  });
  test("unit case 148 formats and validates values", () => {
    const val = roundToCents(148 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 28);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-148", amount: val });
    expect(entry.code).toBe("TX-148");
  });
  test("unit case 149 formats and validates values", () => {
    const val = roundToCents(149 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 29);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-149", amount: val });
    expect(entry.code).toBe("TX-149");
  });
  test("unit case 150 formats and validates values", () => {
    const val = roundToCents(150 * 1.25);
    expect(clamp(val, 0, 10000)).toBe(val);
    const d = addDays(new Date("2026-01-01T00:00:00Z"), 30);
    expect(formatIsoDate(d)).toMatch(/^2026-01-\d{2}$/);
    const entry = normalizeLedgerEntry({ code: "tx-150", amount: val });
    expect(entry.code).toBe("TX-150");
  });
});
