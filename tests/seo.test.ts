import assert from "node:assert/strict";
import test from "node:test";
import { pageMetadata } from "../lib/seo.ts";
import { siteUrl } from "../lib/site.ts";

test("siteUrl falls back and strips paths", () => {
  const original = process.env.NEXT_PUBLIC_SITE_URL;
  delete process.env.NEXT_PUBLIC_SITE_URL;
  assert.equal(siteUrl(), "http://localhost:3000");
  process.env.NEXT_PUBLIC_SITE_URL = "https://example.com/some/path";
  assert.equal(siteUrl(), "https://example.com");
  process.env.NEXT_PUBLIC_SITE_URL = "not a url";
  assert.equal(siteUrl(), "http://localhost:3000");
  if (original === undefined) delete process.env.NEXT_PUBLIC_SITE_URL;
  else process.env.NEXT_PUBLIC_SITE_URL = original;
});

test("metadata has canonical, hreflang and x-default to Bangla", () => {
  process.env.NEXT_PUBLIC_SITE_URL = "https://example.com";
  const meta = pageMetadata("en", "/about", { title: "About", description: "d" });
  assert.equal(meta.alternates?.canonical, "https://example.com/en/about");
  const languages = meta.alternates?.languages as Record<string, string>;
  assert.equal(languages["bn-BD"], "https://example.com/bn/about");
  assert.equal(languages["en-BD"], "https://example.com/en/about");
  assert.equal(languages["x-default"], "https://example.com/bn/about");
  assert.match(String(meta.title), /About/);
  const home = pageMetadata("bn", "/", { title: "হোম", description: "d" });
  assert.equal(home.alternates?.canonical, "https://example.com/bn");
  delete process.env.NEXT_PUBLIC_SITE_URL;
});
