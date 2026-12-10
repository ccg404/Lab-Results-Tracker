const test = require("node:test");
const assert = require("node:assert/strict");
const { category, flags, sanitizeReadings, trailingAverage } = require("./bp-domain.js");

test("classifies readings using the configured first-match thresholds", () => {
  assert.equal(category({ sys: 180, dia: 120 }), "Crisis");
  assert.equal(category({ sys: 160, dia: 88 }), "Stage 2");
  assert.equal(category({ sys: 135, dia: 80 }), "High");
  assert.equal(category({ sys: 110, dia: 55 }), "Low");
  assert.equal(category({ sys: 120, dia: 80 }), "Normal");
});

test("flags either pressure number independently", () => {
  assert.deepEqual(flags({ sys: 135, dia: 85, pulse: 101 }), {
    sys: "H",
    dia: "H",
    pulse: "H",
  });
  assert.deepEqual(flags({ sys: 89, dia: 59, pulse: 59 }), {
    sys: "L",
    dia: "L",
    pulse: "L",
  });
});

test("sanitizes imported readings and rejects missing or implausible values", () => {
  const valid = {
    id: "reading-1",
    datetime: "2026-12-06T09:30",
    sys: 120,
    dia: 80,
    pulse: 72,
    arm: "Left",
    pos: "Sitting, rested 5+ min",
  };
  assert.deepEqual(sanitizeReadings([
    valid,
    { ...valid, id: "missing-sys", sys: undefined },
    { ...valid, id: "invalid-date", datetime: "not-a-date" },
    { ...valid, id: "invalid-pulse", pulse: 500 },
  ]), [valid]);
});

test("averages only readings from the trailing seven calendar days", () => {
  const readings = [
    { datetime: "2026-11-29T23:59", sys: 200, dia: 120, pulse: 100 },
    { datetime: "2026-11-30T00:01", sys: 120, dia: 80, pulse: 70 },
    { datetime: "2026-12-06T09:30", sys: 140, dia: 90, pulse: 80 },
  ];
  assert.deepEqual(trailingAverage(readings, new Date(2026, 11, 6, 12)), {
    count: 2,
    sys: 130,
    dia: 85,
    pulse: 75,
  });
});
