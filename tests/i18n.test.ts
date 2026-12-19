import assert from "node:assert/strict";
import test from "node:test";
import { isLocale, localizedPath, stripLocale } from "../lib/i18n/config.ts";
import { negotiateLocale } from "../lib/i18n/negotiate.ts";
import { getDictionary } from "../lib/i18n/dictionaries.ts";

test("locale detection", () => {
  assert.equal(isLocale("bn"), true);
  assert.equal(isLocale("en"), true);
  assert.equal(isLocale("fr"), false);
  assert.equal(isLocale(undefined), false);
});

test("localized paths", () => {
  assert.equal(localizedPath("bn"), "/bn");
  assert.equal(localizedPath("en", "/about"), "/en/about");
  assert.equal(stripLocale("/bn/about"), "/about");
  assert.equal(stripLocale("/en"), "/");
  assert.equal(stripLocale("/about"), "/about");
  assert.equal(stripLocale("/bnx/about"), "/bnx/about");
});

test("negotiation: cookie wins, then Accept-Language, then Bangla", () => {
  assert.equal(negotiateLocale("en", "bn-BD"), "en");
  assert.equal(negotiateLocale(undefined, "en-US,en;q=0.9"), "en");
  assert.equal(negotiateLocale(undefined, "fr-FR, bn;q=0.8"), "bn");
  assert.equal(negotiateLocale(undefined, "en;q=0.5, bn-BD;q=0.9"), "bn");
  assert.equal(negotiateLocale(undefined, "de-DE"), "bn");
  assert.equal(negotiateLocale("xx", null), "bn");
  assert.equal(negotiateLocale(null, "*"), "bn");
  assert.equal(negotiateLocale(null, "en;q=0, bn;q=0.5"), "bn");
});

test("dictionaries have identical key shapes and no empty strings", () => {
  const shape = (value: unknown): unknown => {
    if (Array.isArray(value)) return value.map(shape);
    if (value && typeof value === "object") {
      return Object.fromEntries(
        Object.entries(value).map(([k, v]) => [k, shape(v)]),
      );
    }
    return typeof value;
  };
  assert.deepEqual(shape(getDictionary("en")), shape(getDictionary("bn")));
  const strings: string[] = [];
  const collect = (value: unknown) => {
    if (typeof value === "string") strings.push(value);
    else if (Array.isArray(value)) value.forEach(collect);
    else if (value && typeof value === "object") Object.values(value).forEach(collect);
  };
  collect(getDictionary("bn"));
  collect(getDictionary("en"));
  assert.ok(strings.length > 20);
  assert.ok(strings.every((s) => s.trim().length > 0));
});
