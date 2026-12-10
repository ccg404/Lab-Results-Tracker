const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");

test("dashboard exposes All, Lab, and Blood pressure trend filters", () => {
  const html = fs.readFileSync("index.html", "utf8");
  assert.match(html, /data-trend-filter="all"/);
  assert.match(html, /data-trend-filter="lab"/);
  assert.match(html, /data-trend-filter="bp"/);
});

test("dashboard spark cards declare their result type", () => {
  const script = fs.readFileSync("script.js", "utf8");
  assert.match(script, /data-trend-type="lab"/);
  assert.match(script, /data-trend-type="bp"/);
  assert.match(script, /function filterSparks\(filter\)/);
});

test("dashboard trend filters have active and source label styles", () => {
  const css = fs.readFileSync("styles.css", "utf8");
  assert.match(css, /\.trend-filters\s*\{/);
  assert.match(css, /\.trend-filter\.on\s*\{/);
  assert.match(css, /\.trend-source\s*\{/);
});

test("hidden trend cards cannot override hidden display", () => {
  const css = fs.readFileSync("styles.css", "utf8");
  assert.match(css, /\[hidden\]\s*\{[^}]*display:\s*none\s*!important/);
});
