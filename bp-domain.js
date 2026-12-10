(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.BPDomain = api;
})(globalThis, function () {
  const inRange = (value, min, max) =>
    Number.isInteger(value) && value >= min && value <= max;

  function category(reading) {
    if (reading.sys >= 180 || reading.dia >= 120) return "Crisis";
    if (reading.sys >= 140 || reading.dia >= 90) return "Stage 2";
    if (reading.sys >= 135 || reading.dia >= 85) return "High";
    if (reading.sys < 90 || reading.dia < 60) return "Low";
    return "Normal";
  }

  function flags(reading) {
    return {
      sys: reading.sys >= 135 ? "H" : reading.sys < 90 ? "L" : "",
      dia: reading.dia >= 85 ? "H" : reading.dia < 60 ? "L" : "",
      pulse:
        reading.pulse == null
          ? ""
          : reading.pulse > 100
            ? "H"
            : reading.pulse < 60
              ? "L"
              : "",
    };
  }

  function sanitizeReadings(readings) {
    if (!Array.isArray(readings)) return [];
    return readings.flatMap((item, index) => {
      if (
        !item ||
        typeof item !== "object" ||
        typeof item.datetime !== "string" ||
        Number.isNaN(Date.parse(item.datetime)) ||
        !inRange(item.sys, 60, 260) ||
        !inRange(item.dia, 30, 180) ||
        (item.pulse != null && item.pulse !== "" && !inRange(item.pulse, 30, 220))
      ) {
        return [];
      }
      const result = {
        id:
          typeof item.id === "string" && /^[A-Za-z0-9_-]+$/.test(item.id)
            ? item.id
            : `bp-import-${Date.now()}-${index}`,
        datetime: item.datetime,
        sys: item.sys,
        dia: item.dia,
        arm: item.arm === "Right" ? "Right" : "Left",
        pos:
          typeof item.pos === "string" && item.pos
            ? item.pos
            : "Sitting, rested 5+ min",
      };
      if (item.pulse != null && item.pulse !== "") result.pulse = item.pulse;
      if (typeof item.tag === "string" && item.tag.trim())
        result.tag = item.tag.trim();
      if (typeof item.note === "string" && item.note.trim())
        result.note = item.note.trim();
      return [result];
    });
  }

  function trailingAverage(readings, now = new Date()) {
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const start = new Date(today);
    start.setDate(start.getDate() - 6);
    const key = (date) =>
      `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    const startKey = key(start);
    const endKey = key(today);
    const recent = readings.filter((reading) => {
      const day = reading.datetime.slice(0, 10);
      return day >= startKey && day <= endKey;
    });
    const average = (property) => {
      const values = recent
        .map((reading) => reading[property])
        .filter(Number.isFinite);
      return values.length
        ? values.reduce((total, value) => total + value, 0) / values.length
        : null;
    };
    return {
      count: recent.length,
      sys: average("sys"),
      dia: average("dia"),
      pulse: average("pulse"),
    };
  }

  return { category, flags, sanitizeReadings, trailingAverage };
});
