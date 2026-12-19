import assert from "node:assert/strict";
import test from "node:test";
import {
  formatCompact,
  formatDate,
  formatNumber,
  formatPercent,
  formatPoisha,
  formatTaka,
  parseLocalizedNumber,
  pluralCategory,
  toBengaliDigits,
  toLatinDigits,
} from "../lib/i18n/format.ts";

test("digit conversion both ways", () => {
  assert.equal(toBengaliDigits(2026), "২০২৬");
  assert.equal(toBengaliDigits("01-3"), "০১-৩");
  assert.equal(toLatinDigits("২০২৬"), "2026");
});

test("parse numbers typed in either digit system", () => {
  assert.equal(parseLocalizedNumber("১২,৩৪,৫৬৭.৮৯"), 1234567.89);
  assert.equal(parseLocalizedNumber("1,250.50"), 1250.5);
  assert.equal(parseLocalizedNumber("  ৪২ "), 42);
  assert.equal(parseLocalizedNumber("-৩.৫"), -3.5);
  assert.equal(parseLocalizedNumber("abc"), null);
  assert.equal(parseLocalizedNumber("1.2.3"), null);
  assert.equal(parseLocalizedNumber(""), null);
  assert.equal(parseLocalizedNumber("১২a"), null);
});

test("Bangla number uses Bengali numerals and lakh grouping", () => {
  assert.equal(formatNumber("bn", 1234567.89), "১২,৩৪,৫৬৭.৮৯");
  assert.equal(formatNumber("en", 1234567.89), "1,234,567.89");
});

test("Taka and poisha formatting", () => {
  assert.equal(formatPoisha("bn", 125050), "১,২৫০.৫০৳");
  assert.match(formatPoisha("en", 125050), /1,250\.50/);
  assert.equal(formatTaka("bn", 500, { maximumFractionDigits: 0 }), "৫০০৳");
  assert.throws(() => formatPoisha("bn", 10.5), TypeError);
});

test("percent and compact", () => {
  assert.equal(formatPercent("bn", 0.457), "৪৫.৭%");
  assert.match(formatCompact("bn", 1234567), /১২/);
});

test("date is Dhaka time with Bangla month", () => {
  const sample = new Date("2026-12-19T12:00:00.000Z");
  assert.equal(formatDate("bn", sample), "শনিবার, ১৯ ডিসেম্বর, ২০২৬");
  assert.match(formatDate("en", sample), /December 19, 2026/);
  // 19:30 UTC is already the next day in Dhaka (UTC+6).
  assert.match(formatDate("bn", new Date("2026-12-19T19:30:00.000Z")), /২০ ডিসেম্বর/);
});

test("plural categories", () => {
  assert.equal(pluralCategory("bn", 1), "one");
  assert.equal(pluralCategory("bn", 5), "other");
  assert.equal(pluralCategory("en", 1), "one");
  assert.equal(pluralCategory("en", 2), "other");
});
