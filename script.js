const T = [
        ["Complete Blood Count"],
        ["wbc", "WBC", "/mm³", 5000, 10000],
        ["rbc", "RBC", "mil/mm³", 4.35, 5.9],
        ["hgb", "Hemoglobin", "g/dL", 13.7, 16.7],
        ["hct", "Hematocrit", "%", 40.5, 49.7],
        ["plt", "Platelets", "/mm³", 144000, 372000],
        ["Red Cell Indices"],
        ["mcv", "MCV", "fL", 79.7, 97],
        ["mch", "MCH", "pg", 26.1, 33.3],
        ["mchc", "MCHC", "g/dL", 32.2, 35],
        ["rdw", "RDW-CV", "%", 13.7, 16.7],
        ["Differential Count"],
        ["neut", "Neutrophils", "%", 43.4, 76.2],
        ["lym", "Lymphocytes", "%", 17.4, 46.2],
        ["mono", "Monocytes", "%", 4.5, 10.5],
        ["eos", "Eosinophils", "%", 2, 3],
        ["baso", "Basophils", "%", 0, 0.5],
        ["Clinical Chemistry"],
        ["na", "Sodium", "mmol/L", 136, 146],
        ["k", "Potassium", "mmol/L", 3.5, 5.3],
        ["phos", "Phosphorus", "mg/dL", 2.5, 5],
        ["alb", "Albumin", "g/dL", 3.5, 5.5],
        ["ca", "Total Calcium", "mg/dL", 8.6, 10.2],
        ["cr", "Creatinine", "mg/dL", 0.9, 1.4],
        ["ua", "Uric Acid", "mg/dL", 3.7, 7],
        ["bun", "BUN", "mg/dL", 7, 19],
      ];
      const TS = T.filter((t) => t.length > 1);
      const $ = (i) => document.getElementById(i);
      let E = [],
        editId = null;
      let B = [],
        bpEditId = null,
        bpShowAll = false;
      const seed = [];
      try {
        const s = localStorage.getItem("labs");
        E = s ? JSON.parse(s) : seed;
      } catch (e) {
        E = seed;
      }
      function save() {
        E.sort((a, b) => a.date.localeCompare(b.date));
        try {
          localStorage.setItem("labs", JSON.stringify(E));
        } catch (e) {}
      }
      const flag = (v, t) =>
        v == null ? "" : v < t[3] ? "L" : v > t[4] ? "H" : "";
      const critChecks = (v) => {
        const out = [];
        if (v.k != null && (v.k > 6.0 || v.k < 3.0)) out.push(`Potassium (K): ${v.k} mmol/L`);
        if (v.hgb != null && v.hgb < 8.0) out.push(`Hemoglobin (Hgb): ${v.hgb} g/dL`);
        if (v.phos != null && (v.phos > 7.0 || v.phos < 2.0)) out.push(`Phosphorus: ${v.phos} mg/dL`);
        return out;
      };
      const fmt = (v) =>
        v == null
          ? "–"
          : (+v).toLocaleString(undefined, { maximumFractionDigits: 2 });
      const fd = (d) =>
        new Date(d + "T00:00").toLocaleDateString(undefined, {
          month: "short",
          day: "numeric",
          year: "2-digit",
        });

      // form
      $("f").innerHTML = (() => {
        let h = "",
          o = false;
        T.forEach((t) => {
          if (t.length == 1) {
            if (o) h += "</div>";
            h += `<div class="fg"><div class="fgt">${t[0]}</div>`;
            o = true;
          } else
            h += `<div class="tr"><label for="i_${t[0]}">${t[1]}<small>${fmt(t[3])} – ${fmt(t[4])}</small></label><input type="number" inputmode="decimal" step="any" id="i_${t[0]}" name="${t[0]}" placeholder="—" aria-describedby="fl_${t[0]}"><span class="u">${t[2]}</span><span class="fl" id="fl_${t[0]}" aria-live="polite"></span></div>`;
        });
        return h + "</div>";
      })();
      function lf() {
        TS.forEach((t) => {
          const x = $("i_" + t[0]).value,
            f = x === "" ? "" : flag(parseFloat(x), t),
            e = $("fl_" + t[0]);
          e.textContent =
            f == "H" ? "High" : f == "L" ? "Low" : x === "" ? "" : "OK";
          e.className = "fl " + (f || (x === "" ? "" : "ok"));
        });
      }
      $("f").addEventListener("input", lf);
      function tab(n) {
        ["entry", "bp", "dash"].forEach((k) => {
                const isActive = k == n;
                $("tab-" + k).hidden = !isActive;
                $("b-" + k).classList.toggle("on", isActive);
                $("b-" + k).setAttribute("aria-selected", isActive);
                $("b-" + k).setAttribute("tabindex", isActive ? "0" : "-1");
        });
        scrollTo(0, 0);
      }
      $("b-entry").onclick = () => tab("entry");
      $("b-bp").onclick = () => tab("bp");
      $("b-dash").onclick = () => tab("dash");
            // Keyboard navigation for tabs
            document.querySelector(".tabs").addEventListener("keydown", (e) => {
              const tabs = ["b-entry", "b-bp", "b-dash"];
              const current = tabs.findIndex((id) => document.getElementById(id) === document.activeElement);
              if (current === -1) return;
              let next = current;
              if (e.key === "ArrowRight") next = (current + 1) % tabs.length;
              else if (e.key === "ArrowLeft") next = (current - 1 + tabs.length) % tabs.length;
              else if (e.key === "Home") next = 0;
              else if (e.key === "End") next = tabs.length - 1;
              else return;
              e.preventDefault();
              document.getElementById(tabs[next]).click();
              document.getElementById(tabs[next]).focus();
            });
      function toast(m, type = "info") {
        const t = $("toast");
              t.textContent = m;
              t.className = "on " + type;
              t.setAttribute("role", type === "critical" || type === "error" ? "alert" : "status");
              setTimeout(() => t.classList.remove("on"), type === "critical" ? 5000 : 1800);
      }
      const esc = (value) =>
        String(value ?? "").replace(/[&<>"']/g, (char) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[char],
        );
      const dateTimeLocal = (date = new Date()) =>
        new Date(date.getTime() - date.getTimezoneOffset() * 60000)
          .toISOString()
          .slice(0, 16);
      const formatBPDate = (datetime) =>
        new Date(datetime).toLocaleString(undefined, {
          month: "short",
          day: "numeric",
          year: "2-digit",
          hour: "numeric",
          minute: "2-digit",
        });
      function sortBP() {
        B.sort((a, b) => Date.parse(a.datetime) - Date.parse(b.datetime));
      }
      function saveBP() {
        sortBP();
        try {
          localStorage.setItem("bp", JSON.stringify(B));
          return true;
        } catch (error) {
          toast("Could not save BP readings to this browser.", "error");
          console.error(error);
          return false;
        }
      }
      function loadBP() {
        try {
          const stored = localStorage.getItem("bp");
          if (!stored) return;
          const parsed = JSON.parse(stored);
          if (!Array.isArray(parsed)) throw new Error("Saved BP data is not a list.");
          B = BPDomain.sanitizeReadings(parsed);
          sortBP();
          if (B.length !== parsed.length)
            toast("Some saved BP readings were invalid and were skipped.", "warning");
        } catch (error) {
          toast("Could not read saved BP data. The stored data was left untouched.", "error");
          console.error(error);
        }
      }
      $("ts").innerHTML = TS.map(
        (t) => `<option value="${t[0]}">${t[1]}</option>`,
      ).join("");
      $("ts").value = "hgb";
      function clearForm() {
        editId = null;
        $("ft").textContent = "New laboratory panel entry";
        $("d").value = new Date().toISOString().slice(0, 10);
        $("rm").value = "";
        TS.forEach((t) => ($("i_" + t[0]).value = ""));
        lf();
      }
      $("cl").onclick = clearForm;
      $("entry-form").onsubmit = (event) => {
        event.preventDefault();
        const d = $("d").value;
        if (!d) {
          $("date-error").hidden = false;
          $("d").setAttribute("aria-invalid", "true");
          $("d").focus();
          return;
        }
        $("date-error").hidden = true;
        $("d").setAttribute("aria-invalid", "false");
        const v = {};
        TS.forEach((t) => {
          const x = $("i_" + t[0]).value;
          if (x !== "") v[t[0]] = parseFloat(x);
        });
        if (!Object.keys(v).length) {
          toast("Enter at least one lab value", "warning");
          $("i_" + TS[0][0]).focus();
          return;
        }
        const o = {
          id: editId || "e" + Date.now(),
          date: d,
          rm: $("rm").value.trim(),
          v,
        };
        E = E.filter((e) => e.id !== o.id);
        E.push(o);
        save();
        clearForm();
        render();
        toast("Entry saved", "success");

        // Critical value checks
        const krit = critChecks(v);
        if (krit.length > 0) {
          setTimeout(() => {
            toast(`CRITICAL VALUE ALERT: ${krit.join(", ")}`, "critical");
          }, 1900);
        }
      };
      function edit(id) {
        const e = E.find((x) => x.id == id);
        editId = id;
        $("ft").textContent = "Edit entry";
        $("d").value = e.date;
        $("rm").value = e.rm || "";
        TS.forEach((t) => ($("i_" + t[0]).value = e.v[t[0]] ?? ""));
        lf();
        tab("entry");
      }
      function del(id) {
        if (confirm("Delete this entry?")) {
          E = E.filter((e) => e.id != id);
          save();
          render();
        }
      }

      const bpFields = [
        $("bp-dt"),
        $("bp-sys"),
        $("bp-dia"),
        $("bp-pulse"),
      ];
      function bpFieldError(input) {
        if (input.id === "bp-dt")
          return input.value && !Number.isNaN(Date.parse(input.value))
            ? ""
            : "Choose a valid date and time.";
        if (!input.value) return input.required ? "This value is required." : "";
        const value = input.valueAsNumber;
        const min = Number(input.min);
        const max = Number(input.max);
        return Number.isInteger(value) && value >= min && value <= max
          ? ""
          : `Enter a whole number from ${min} to ${max}.`;
      }
      function setBPFieldError(input, message) {
        const error = $(input.dataset.error);
        error.hidden = !message;
        input.setAttribute("aria-invalid", message ? "true" : "false");
        const ids = (input.getAttribute("aria-describedby") || "")
          .split(/\s+/)
          .filter((id) => id && id !== input.dataset.error);
        if (message) ids.push(input.dataset.error);
        if (ids.length) input.setAttribute("aria-describedby", ids.join(" "));
        else input.removeAttribute("aria-describedby");
        if (message) error.textContent = message;
      }
      let bpAnnounceTimer;
      let bpAnnouncedField;
      function announceBPError(input, message) {
        const announcer = $("bp-error-announcer");
        if (!message) {
          if (bpAnnouncedField === input) {
            clearTimeout(bpAnnounceTimer);
            announcer.textContent = "";
            bpAnnouncedField = null;
          }
          return;
        }
        if (bpAnnouncedField === input) return;
        clearTimeout(bpAnnounceTimer);
        const label =
          input.labels?.[0]?.childNodes[0]?.textContent.trim() || input.name;
        bpAnnouncedField = input;
        announcer.textContent = "";
        bpAnnounceTimer = setTimeout(() => {
          announcer.textContent = `${label}: ${message}`;
        }, 500);
      }
      function updateBPLive() {
        const sys = $("bp-sys").valueAsNumber;
        const dia = $("bp-dia").valueAsNumber;
        const pulse = $("bp-pulse").valueAsNumber;
        const summary = [];
        if (Number.isFinite(sys)) summary.push(`SYS ${sys} ${BPDomain.flags({ sys, dia: 0 }).sys || "OK"}`);
        if (Number.isFinite(dia)) summary.push(`DIA ${dia} ${BPDomain.flags({ sys: 0, dia }).dia || "OK"}`);
        if (Number.isFinite(pulse)) summary.push(`Pulse ${pulse} ${BPDomain.flags({ sys: 0, dia: 0, pulse }).pulse || "OK"}`);
        if (Number.isFinite(sys) && Number.isFinite(dia) && sys <= dia)
          summary.push("Check: SYS is usually higher than DIA.");
        $("bp-live-status").textContent = summary.join(" · ");
      }
      bpFields.forEach((input) => {
        input.addEventListener("blur", () => {
          const error = bpFieldError(input);
          setBPFieldError(input, error);
          announceBPError(input, error);
        });
        input.addEventListener("focus", () => {
          announceBPError(input, "");
        });
        input.addEventListener("input", () => {
          if (input.getAttribute("aria-invalid") === "true") {
            const error = bpFieldError(input);
            setBPFieldError(input, error);
            announceBPError(input, error);
          }
          updateBPLive();
        });
        input.addEventListener("change", () => {
          const error = bpFieldError(input);
          setBPFieldError(input, error);
          announceBPError(input, error);
        });
      });
      function clearBPForm() {
        clearTimeout(bpAnnounceTimer);
        $("bp-error-announcer").textContent = "";
        bpAnnouncedField = null;
        bpEditId = null;
        $("bp-ft").textContent = "New blood pressure reading";
        $("bp-dt").value = dateTimeLocal();
        $("bp-arm").value = B.length ? B[B.length - 1].arm : "Left";
        $("bp-pos").value = "Sitting, rested 5+ min";
        $("bp-sys").value = "";
        $("bp-dia").value = "";
        $("bp-pulse").value = "";
        $("bp-tag").value = "";
        $("bp-note").value = "";
        bpFields.forEach((input) => setBPFieldError(input, ""));
        updateBPLive();
      }
      $("bp-cl").onclick = clearBPForm;
      $("bp-form").addEventListener("submit", (event) => {
        event.preventDefault();
        const invalid = bpFields
          .map((input) => [input, bpFieldError(input)])
          .filter(([, error]) => error);
        bpFields.forEach((input) => {
          const error = invalid.find(([field]) => field === input)?.[1] || "";
          setBPFieldError(input, error);
        });
        if (invalid.length) {
          $("bp-live-status").textContent = "Correct the highlighted values before saving.";
          invalid[0][0].focus();
          return;
        }
        const sys = $("bp-sys").valueAsNumber;
        const dia = $("bp-dia").valueAsNumber;
        const pulseInput = $("bp-pulse").value;
        const previous = [...B].filter((reading) => reading.id !== bpEditId).pop();
        const arm = $("bp-arm").value;
        const switchedArm = previous && previous.arm !== arm;
        const reading = {
          id: bpEditId || `bp${Date.now()}`,
          datetime: $("bp-dt").value,
          sys,
          dia,
          ...(pulseInput ? { pulse: $("bp-pulse").valueAsNumber } : {}),
          arm,
          pos: $("bp-pos").value,
          ...($("bp-tag").value.trim() ? { tag: $("bp-tag").value.trim() } : {}),
          ...($("bp-note").value.trim() ? { note: $("bp-note").value.trim() } : {}),
        };
        const previousReadings = B;
        B = B.filter((item) => item.id !== reading.id);
        B.push(reading);
        const saved = saveBP();
        if (!saved) {
          B = previousReadings;
          return;
        }
        clearBPForm();
        render();
        toast("Blood pressure reading saved", "success");
        if (switchedArm)
          setTimeout(
            () => toast(`Consider using the same arm (${previous.arm}) each time.`, "warning"),
            1900,
          );
        if (sys <= dia)
          setTimeout(
            () => toast("Check this reading: SYS is usually higher than DIA.", "warning"),
            switchedArm ? 3900 : 1900,
          );
      });
      function editBP(id) {
        const reading = B.find((item) => item.id === id);
        if (!reading) return;
        bpEditId = id;
        $("bp-ft").textContent = "Edit blood pressure reading";
        $("bp-dt").value = reading.datetime.slice(0, 16);
        $("bp-arm").value = reading.arm;
        $("bp-pos").value = reading.pos;
        $("bp-sys").value = reading.sys;
        $("bp-dia").value = reading.dia;
        $("bp-pulse").value = reading.pulse ?? "";
        $("bp-tag").value = reading.tag || "";
        $("bp-note").value = reading.note || "";
        bpFields.forEach((input) => setBPFieldError(input, ""));
        updateBPLive();
        tab("bp");
        $("bp-sys").focus();
      }
      function deleteBP(id) {
        if (!confirm("Delete this blood pressure reading?")) return;
        const previousReadings = B;
        B = B.filter((reading) => reading.id !== id);
        if (!saveBP()) {
          B = previousReadings;
          return;
        }
        render();
        toast("Blood pressure reading deleted", "success");
      }

      // compare
      function cmp() {
        const c = E.slice(-8);
        if (!c.length) {
          $("cmp").innerHTML = "<p class='rng'>No entries yet. Add a result in Lab entry.</p>";
          return;
        }
        let h = `<table><caption>Latest 8 laboratory entries</caption><thead><tr><th scope="col">Test</th><th scope="col">Range</th>${c.map((e) => `<th scope="col">${fd(e.date)}${e.rm ? `<div class="rng">${e.rm}</div>` : ""}</th>`).join("")}</tr></thead><tbody>`;
        T.forEach((t) => {
          if (t.length == 1) {
            h += `<tr><td colspan="${c.length + 2}" style="color:var(--ac);font-weight:600">${t[0]}</td></tr>`;
            return;
          }
          h +=
            `<tr><th scope="row">${t[1]} <span class="rng">${t[2]}</span></th><td class="rng">${fmt(t[3])}–${fmt(t[4])}</td>` +
            c
              .map((e) => {
                const v = e.v[t[0]],
                  f = flag(v, t);
                return `<td class="${f}">${fmt(v)}${f ? " " + f : ""}</td>`;
              })
              .join("") +
            "</tr>";
        });
        h +=
          `<tr><th scope="row">BP average <span class="rng">SYS/DIA · pulse</span></th><td class="rng">mmHg · bpm</td>` +
          c
            .map((entry) => {
              const readings = B.filter(
                (reading) => reading.datetime.slice(0, 10) === entry.date,
              );
              if (!readings.length) return "<td>–</td>";
              const average = (property) => {
                const values = readings
                  .map((reading) => reading[property])
                  .filter(Number.isFinite);
                return values.length
                  ? values.reduce((total, value) => total + value, 0) / values.length
                  : null;
              };
              const sys = average("sys");
              const dia = average("dia");
              const pulse = average("pulse");
              const flags = BPDomain.flags({ sys, dia, pulse });
              const labels = [...new Set(Object.values(flags).filter(Boolean))];
              const css = labels.includes("H") ? "H" : labels.includes("L") ? "L" : "";
              return `<td class="${css}">${Math.round(sys)}/${Math.round(dia)}${pulse == null ? "" : ` · ${Math.round(pulse)}`}${labels.length ? ` ${labels.join("/")}` : ""}</td>`;
            })
            .join("") +
          "</tr>";
        $("cmp").innerHTML = h + "</tbody></table>";
      }

      // chart
      function chart() {
        const t = TS.find((x) => x[0] == $("ts").value),
          k = t[0];
        $("tr").textContent = `Reference: ${fmt(t[3])}–${fmt(t[4])} ${t[2]}`;
        const p = E.filter((e) => e.v[k] != null).map((e) => ({
          d: e.date,
          v: e.v[k],
        }));
        const s = $("ch");
        if (!p.length) {
          s.setAttribute("role", "img");
          s.setAttribute("aria-label", `No trend data available for ${t[1]}`);
          s.innerHTML = `<title>No trend data for ${t[1]}</title><text x="320" y="125" text-anchor="middle" fill="currentColor" opacity=".6">No data for this test</text>`;
          $("st").innerHTML = "";
          return;
        }
        const W = 640,
          H = 250,
          L = 52,
          R = 14,
          Tp = 14,
          B = 34;
        const all = p.map((a) => a.v).concat([t[3], t[4]]);
        let mn = Math.min(...all),
          mx = Math.max(...all);
        const pad = (mx - mn || 1) * 0.12;
        mn -= pad;
        mx += pad;
        const X = (i) =>
            L +
            (p.length == 1
              ? (W - L - R) / 2
              : (i * (W - L - R)) / (p.length - 1)),
          Y = (v) => Tp + ((mx - v) * (H - Tp - B)) / (mx - mn);
        let o = `<rect x="${L}" y="${Y(t[4])}" width="${W - L - R}" height="${Math.max(2, Y(t[3]) - Y(t[4]))}" fill="var(--band)"/>`;
        for (let i = 0; i <= 4; i++) {
          const v = mn + ((mx - mn) * i) / 4,
            y = Y(v);
          o += `<line x1="${L}" x2="${W - R}" y1="${y}" y2="${y}" stroke="var(--mut)" stroke-opacity=".3"/><text x="${L - 6}" y="${y + 4}" text-anchor="end" font-size="11" fill="var(--mut)">${fmt(v)}</text>`;
        }
        o += `<polyline fill="none" stroke="var(--tx)" stroke-width="3" points="${p.map((a, i) => X(i) + "," + Y(a.v)).join(" ")}"/>`;
        const step = Math.ceil(p.length / 7);
        p.forEach((a, i) => {
          const f = flag(a.v, t),
            col = f == "H" ? "var(--hi)" : f == "L" ? "var(--lo)" : "var(--ac)";
          o += `<circle cx="${X(i)}" cy="${Y(a.v)}" r="5" fill="${col}"><title>${fd(a.d)}: ${fmt(a.v)} ${t[2]}</title></circle>`;
          if (i % step == 0)
            o += `<text x="${X(i)}" y="${H - 12}" text-anchor="middle" font-size="11" fill="var(--mut)">${fd(a.d)}</text>`;
        });
        s.setAttribute("role", "img");
        s.setAttribute("aria-label", `${t[1]} trend, ${p.length} recorded ${p.length === 1 ? "result" : "results"}`);
        s.innerHTML = `<title>${t[1]} trend</title>${o}`;
        const hi = p.filter((a) => a.v > t[4]).length,
          lo = p.filter((a) => a.v < t[3]).length,
          last = p[p.length - 1],
          prev = p[p.length - 2];
        $("st").innerHTML =
          `<span>Latest: ${fmt(last.v)} ${flag(last.v, t)}</span>` +
          (prev
            ? `<span>Change: ${last.v - prev.v > 0 ? "+" : ""}${fmt(last.v - prev.v)}</span>`
            : "") +
          `<span>High ${hi}×</span><span>Low ${lo}×</span><span>Normal ${p.length - hi - lo}×</span>`;
      }
      $("ts").onchange = chart;

      function bpChart() {
        const series = $("bp-ts").value;
        const isPulse = series === "pulse";
        const readings = B.filter((reading) => !isPulse || reading.pulse != null);
        const svg = $("bp-ch");
        const seriesName = isPulse ? "Pulse" : "Blood pressure";
        $("bp-tr").textContent = isPulse
          ? "Reference: 60–100 bpm"
          : "Normal bands: SYS 90–135 · DIA 60–85 mmHg";
        if (!readings.length) {
          svg.setAttribute("role", "img");
          svg.setAttribute("aria-label", `No ${seriesName.toLowerCase()} trend data available`);
          const emptyText = isPulse ? "No pulse readings yet" : "No blood pressure readings yet";
          svg.innerHTML = `<title>No ${seriesName.toLowerCase()} trend data</title><text x="320" y="125" text-anchor="middle" fill="currentColor" opacity=".6">${emptyText}</text>`;
          $("bp-st").innerHTML = "";
          return;
        }
        const W = 640,
          H = 250,
          L = 52,
          R = 14,
          Tp = 14,
          bottom = 36;
        const bands = isPulse ? [[60, 100]] : [[60, 85], [90, 135]];
        const values = isPulse
          ? readings.map((reading) => reading.pulse)
          : readings.flatMap((reading) => [reading.sys, reading.dia]);
        const all = values.concat(bands.flat());
        let min = Math.min(...all);
        let max = Math.max(...all);
        const padding = (max - min || 1) * 0.12;
        min -= padding;
        max += padding;
        const x = (index) =>
          L +
          (readings.length === 1
            ? (W - L - R) / 2
            : (index * (W - L - R)) / (readings.length - 1));
        const y = (value) => Tp + ((max - value) * (H - Tp - bottom)) / (max - min);
        const pointValue = (reading) => (isPulse ? reading.pulse : null);
        const dayCounts = new Map();
        readings.forEach((reading) => {
          const day = reading.datetime.slice(0, 10);
          dayCounts.set(day, (dayCounts.get(day) || 0) + 1);
        });
        let markup = bands
          .map(
            ([low, high]) =>
              `<rect x="${L}" y="${y(high)}" width="${W - L - R}" height="${Math.max(2, y(low) - y(high))}" fill="var(--band)"/>`,
          )
          .join("");
        for (let index = 0; index <= 4; index++) {
          const value = min + ((max - min) * index) / 4;
          const yPos = y(value);
          markup += `<line x1="${L}" x2="${W - R}" y1="${yPos}" y2="${yPos}" stroke="var(--mut)" stroke-opacity=".3"/><text x="${L - 6}" y="${yPos + 4}" text-anchor="end" font-size="11" fill="var(--mut)">${fmt(value)}</text>`;
        }
        const paths = isPulse
          ? [
              {
                key: "pulse",
                color: "var(--tx)",
                label: "Pulse",
                points: readings.map(pointValue),
              },
            ]
          : [
              {
                key: "sys",
                color: "var(--tx)",
                label: "SYS",
                points: readings.map((reading) => reading.sys),
              },
              {
                key: "dia",
                color: "var(--ac)",
                label: "DIA",
                points: readings.map((reading) => reading.dia),
              },
            ];
        paths.forEach((path) => {
          markup += `<polyline fill="none" stroke="${path.color}" stroke-width="3" points="${path.points.map((value, index) => `${x(index)},${y(value)}`).join(" ")}"/>`;
          path.points.forEach((value, index) => {
            const reading = readings[index];
            const flag = BPDomain.flags(reading)[path.key];
            markup += `<circle cx="${x(index)}" cy="${y(value)}" r="5" fill="${colOf(flag)}"><title>${formatBPDate(reading.datetime)}: ${path.label} ${fmt(value)}${flag ? ` ${flag}` : ""}</title></circle>`;
          });
        });
        const step = Math.ceil(readings.length / 7);
        readings.forEach((reading, index) => {
          if (index % step !== 0 && index !== readings.length - 1) return;
          const day = reading.datetime.slice(0, 10);
          const label =
            dayCounts.get(day) > 1
              ? new Date(reading.datetime).toLocaleTimeString(undefined, {
                  hour: "numeric",
                  minute: "2-digit",
                })
              : fd(day);
          markup += `<text x="${x(index)}" y="${H - 12}" text-anchor="middle" font-size="11" fill="var(--mut)">${esc(label)}</text>`;
        });
        svg.setAttribute("role", "img");
        svg.setAttribute(
          "aria-label",
          `${seriesName} trend, ${readings.length} recorded ${readings.length === 1 ? "reading" : "readings"}`,
        );
        svg.innerHTML = `<title>${seriesName} trend</title>${markup}`;
        if (isPulse) {
          const last = readings[readings.length - 1];
          const flag = BPDomain.flags(last).pulse;
          $("bp-st").innerHTML = `<span>Pulse ${fmt(last.pulse)} ${flag || "OK"}</span><span>Normal band 60–100 bpm</span>`;
          return;
        }
        const last = readings[readings.length - 1];
        const lastFlags = BPDomain.flags(last);
        const high = readings.filter(
          (reading) => reading.sys >= 135 || reading.dia >= 85,
        ).length;
        const low = readings.filter(
          (reading) => reading.sys < 90 || reading.dia < 60,
        ).length;
        $("bp-st").innerHTML = `<span>SYS ${last.sys} ${lastFlags.sys || "OK"}</span><span>DIA ${last.dia} ${lastFlags.dia || "OK"}</span><span>${BPDomain.category(last)}</span><span>High ${high}×</span><span>Low ${low}×</span>`;
      }
      $("bp-ts").onchange = bpChart;

      // list
      function list() {
        $("ls").innerHTML = E.length
          ? [...E]
              .reverse()
              .map((e) => {
                const bad = TS.filter((t) => flag(e.v[t[0]], t))
                  .map(
                    (t) =>
                      `<span class="${flag(e.v[t[0]], t)}">${t[1]} ${flag(e.v[t[0]], t)}</span>`,
                  )
                  .join(", ");
                return `<div class="row" style="justify-content:space-between;border-bottom:1px solid var(--bd);padding:8px 0"><div><b>${fd(e.date)}</b> ${e.rm ? `<span class="rng">${e.rm}</span>` : ""}<div style="font-size:.82rem">${bad || "All in range"}</div></div><div class="row"><button class="s" onclick="edit('${e.id}')">Edit</button><button class="s" onclick="del('${e.id}')">Delete</button></div></div>`;
              })
              .join("")
          : "<p class='rng'>No entries yet.</p>";
      }
      function bpList() {
        const newestFirst = [...B].reverse();
        const visible = bpShowAll ? newestFirst : newestFirst.slice(0, 20);
        $("bp-count-info").textContent = B.length
          ? `${B.length} ${B.length === 1 ? "reading" : "readings"}`
          : "No readings";
        $("bp-show-all").hidden = B.length <= 20;
        $("bp-show-all").textContent = bpShowAll ? "Show latest 20" : "Show all history";
        $("bp-ls").innerHTML = visible.length
          ? visible
              .map((reading) => {
                const flags = BPDomain.flags(reading);
                const values = [
                  `<span class="${flags.sys}">SYS ${reading.sys} ${flags.sys}</span>`,
                  `<span class="${flags.dia}">DIA ${reading.dia} ${flags.dia}</span>`,
                  reading.pulse == null
                    ? ""
                    : `<span class="${flags.pulse}">Pulse ${reading.pulse} ${flags.pulse}</span>`,
                ].filter(Boolean);
                const date = formatBPDate(reading.datetime);
                return `<article class="bp-row" aria-label="Blood pressure reading from ${esc(date)}" style="border-bottom:2px solid var(--bd);padding:10px 0"><div class="row" style="justify-content:space-between"><div style="min-width:0;flex:1;overflow-wrap:anywhere"><strong>${esc(date)}</strong><div class="row">${values.join(" · ")}</div><div><span>${esc(BPDomain.category(reading))}</span> · ${esc(reading.arm)} arm · ${esc(reading.pos)}</div>${reading.tag ? `<div class="rng">${esc(reading.tag)}</div>` : ""}${reading.note ? `<div>${esc(reading.note)}</div>` : ""}</div><div class="row"><button type="button" class="s" data-bp-action="edit" data-id="${esc(reading.id)}" aria-label="Edit reading from ${esc(date)}">Edit</button><button type="button" class="s" data-bp-action="delete" data-id="${esc(reading.id)}" aria-label="Delete reading from ${esc(date)}">Delete</button></div></div></article>`;
              })
              .join("")
          : "<p class='rng'>No blood pressure readings yet. Add one above.</p>";
      }
      $("bp-show-all").onclick = () => {
        bpShowAll = !bpShowAll;
        bpList();
      };
      $("bp-ls").addEventListener("click", (event) => {
        const button = event.target.closest("button[data-bp-action]");
        if (!button) return;
        if (button.dataset.bpAction === "edit") editBP(button.dataset.id);
        else if (button.dataset.bpAction === "delete") deleteBP(button.dataset.id);
      });
      const colOf = (f) =>
        f == "H" ? "var(--hi)" : f == "L" ? "var(--lo)" : "var(--ac)";
      function bpDash() {
        const latest = B[B.length - 1];
        if (!latest) {
          $("bp-sd").textContent = "";
          $("bp-main").innerHTML =
            "<p class='rng'>No blood pressure readings yet. Add one in the Blood pressure tab.</p>";
          $("bp-avg").innerHTML = "";
          return;
        }
        const flags = BPDomain.flags(latest);
        $("bp-sd").textContent = "· " + formatBPDate(latest.datetime);
        $("bp-main").innerHTML = `<div class="row"><strong class="${flags.sys}">SYS ${latest.sys}</strong><span>/</span><strong class="${flags.dia}">DIA ${latest.dia} mmHg</strong></div><div>Pulse ${latest.pulse == null ? "–" : `${latest.pulse} bpm${flags.pulse ? ` ${flags.pulse}` : ""}`}</div><div><strong>${esc(BPDomain.category(latest))}</strong> · ${esc(latest.arm)} arm</div><div>${esc(latest.pos)}</div>${latest.tag ? `<div class="rng">${esc(latest.tag)}</div>` : ""}`;
        const average = BPDomain.trailingAverage(B);
        $("bp-avg").innerHTML = average.count
          ? `<strong>7-calendar-day average</strong><div>${Math.round(average.sys)}/${Math.round(average.dia)} mmHg${average.pulse == null ? "" : ` · ${Math.round(average.pulse)} bpm`}</div><div class="rng">From ${average.count} ${average.count === 1 ? "reading" : "readings"}</div>`
          : "<p class='rng'>No readings in the past 7 calendar days.</p>";
      }
      function snap() {
        const e = E[E.length - 1];
        if (!e) {
          $("sn").innerHTML = "<p class='rng'>No entries yet.</p>";
          $("dn").innerHTML = "<p class='rng'>0/0 in range</p>";
          $("sd").textContent = "";
          $("ch").setAttribute("role", "img");
          $("ch").setAttribute("aria-label", "No trend data available");
          $("ch").innerHTML = "<text x='320' y='125' text-anchor='middle' fill='currentColor' opacity='.6'>No data available</text>";
          $("st").innerHTML = "";
          $("sp").innerHTML = "<p class='rng'>No trends available</p>";
          $("cmp").innerHTML = "<p class='rng'>No comparison data available</p>";
          return;
        }
        $("sd").textContent = "· " + fd(e.date) + (e.rm ? " · " + e.rm : "");
        let n = 0,
          h = 0,
          l = 0;
        $("sn").innerHTML = TS.filter((t) => e.v[t[0]] != null)
          .map((t) => {
            const v = e.v[t[0]],
              f = flag(v, t);
            f == "H" ? h++ : f == "L" ? l++ : n++;
            const sp = t[4] - t[3],
              mn = t[3] - sp * 0.6,
              mx = t[4] + sp * 0.6,
              P = (x) =>
                Math.min(100, Math.max(0, ((x - mn) / (mx - mn)) * 100)),
              a = P(t[3]),
              b = P(t[4]);
            return `<div style="font-size:.8rem"><div class="row" style="justify-content:space-between;gap:4px"><span>${t[1]}</span><span class="${f}">${fmt(v)} ${f}</span></div><div style="position:relative;height:8px;background:var(--card);border:2px solid var(--bd);margin:4px 0 8px"><div style="position:absolute;left:${a}%;width:${b - a}%;height:100%;background:var(--ac);opacity:.7"></div><div style="position:absolute;left:calc(${P(v)}% - 2px);top:-5px;width:6px;height:16px;border:2px solid var(--bd);background:${colOf(f)}"></div></div></div>`;
          })
          .join("");
        const tot = n + h + l,
          C = 2 * Math.PI * 40;
        let off = 0;
        const seg = (c, k) => {
          const L = (k / tot) * C,
            s = `<circle r="40" cx="60" cy="60" fill="none" stroke="${c}" stroke-width="16" stroke-opacity="1" stroke-dasharray="${L} ${C - L}" stroke-dashoffset="${-off}" transform="rotate(-90 60 60)"/>`;
          off += L;
          return k ? s : "";
        };
        $("dn").innerHTML =
          `<svg viewBox="0 0 120 120" style="width:120px;margin:0 auto">${seg("var(--ac)", n)}${seg("var(--hi)", h)}${seg("var(--lo)", l)}<text x="60" y="58" text-anchor="middle" font-size="22" font-weight="700" fill="currentColor">${n}/${tot}</text><text x="60" y="74" text-anchor="middle" font-size="10" fill="var(--mut)">in range</text></svg><div class="chips row" style="justify-content:center;margin-top:6px"><span class="H">${h} high</span><span class="L">${l} low</span></div>`;
      }
      function filterSparks(filter) {
        document.querySelectorAll("[data-trend-type]").forEach((card) => {
          card.hidden = filter !== "all" && card.dataset.trendType !== filter;
        });
        document.querySelectorAll(".trend-filter").forEach((button) => {
          const isActive = button.dataset.trendFilter === filter;
          button.classList.toggle("on", isActive);
          button.setAttribute("aria-pressed", isActive ? "true" : "false");
        });
      }
      function spark() {
        const labSparks = TS.map((t) => {
          const p = E.filter((e) => e.v[t[0]] != null).map((e) => e.v[t[0]]);
          if (!p.length) return "";
          const all = p.concat([t[3], t[4]]);
          let mn = Math.min(...all),
            mx = Math.max(...all);
          const pd = (mx - mn || 1) * 0.1;
          mn -= pd;
          mx += pd;
          const X = (i) =>
              6 + (p.length == 1 ? 54 : (i * 108) / (p.length - 1)),
            Y = (v) => 4 + ((mx - v) * 32) / (mx - mn),
            last = p[p.length - 1],
            f = flag(last, t);
          return `<button type="button" class="spark-card" data-trend-type="lab" data-test="${t[0]}" aria-label="Open ${t[1]} laboratory trend"><div class="row" style="justify-content:space-between;font-size:.78rem;gap:4px"><span>${t[1]}</span><span class="trend-source">LAB</span></div><div class="row" style="justify-content:space-between;font-size:.78rem;gap:4px"><span class="rng">Latest</span><span class="${f}">${fmt(last)}</span></div><svg aria-hidden="true" viewBox="0 0 120 40"><rect x="0" y="${Y(t[4])}" width="120" height="${Math.max(1, Y(t[3]) - Y(t[4]))}" fill="var(--band)"/><polyline fill="none" stroke="var(--tx)" stroke-width="2" points="${p.map((v, i) => X(i) + "," + Y(v)).join(" ")}"/>${p.map((v, i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="2.5" fill="${colOf(flag(v, t))}"/>`).join("")}</svg></button>`;
        }).join("");
        const bpSparks = [
          { key: "sys", label: "Systolic", series: "pressure", low: 90, high: 135 },
          { key: "dia", label: "Diastolic", series: "pressure", low: 60, high: 85 },
          { key: "pulse", label: "Pulse", series: "pulse", low: 60, high: 100 },
        ]
          .map((metric) => {
            const readings = B.filter(
              (reading) => reading[metric.key] != null,
            );
            const values = readings.map((reading) => reading[metric.key]);
            if (!values.length)
              return `<button type="button" class="spark-card bp-spark-card" data-trend-type="bp" data-bp-series="${metric.series}" aria-label="Open ${metric.label} blood pressure trend"><div class="row" style="justify-content:space-between;font-size:.78rem"><span>${metric.label}</span><span class="trend-source">BP</span></div><span class="rng">No readings yet</span></button>`;
            const all = values.concat([metric.low, metric.high]);
            let min = Math.min(...all);
            let max = Math.max(...all);
            const padding = (max - min || 1) * 0.1;
            min -= padding;
            max += padding;
            const x = (index) =>
              6 + (values.length === 1 ? 54 : (index * 108) / (values.length - 1));
            const y = (value) => 4 + ((max - value) * 32) / (max - min);
            const last = readings[readings.length - 1];
            const lastFlag = BPDomain.flags(last)[metric.key];
            const points = values.map((value, index) => `${x(index)},${y(value)}`);
            return `<button type="button" class="spark-card bp-spark-card" data-trend-type="bp" data-bp-series="${metric.series}" aria-label="Open ${metric.label} blood pressure trend"><div class="row" style="justify-content:space-between;font-size:.78rem;gap:4px"><span>${metric.label}</span><span class="trend-source">BP</span></div><div class="row" style="justify-content:space-between;font-size:.78rem;gap:4px"><span class="rng">Latest</span><span class="${lastFlag}">${fmt(values[values.length - 1])}</span></div><svg aria-hidden="true" viewBox="0 0 120 40"><rect x="0" y="${y(metric.high)}" width="120" height="${Math.max(1, y(metric.low) - y(metric.high))}" fill="var(--band)"/><polyline fill="none" stroke="var(--tx)" stroke-width="2" points="${points.join(" ")}"/>${values.map((value, index) => `<circle cx="${x(index)}" cy="${y(value)}" r="2.5" fill="${colOf(BPDomain.flags(readings[index])[metric.key])}"/>`).join("")}</svg></button>`;
          })
          .join("");
        $("sp").innerHTML = labSparks + bpSparks;
        filterSparks("all");
        document.querySelectorAll(".trend-filter").forEach((button) => {
          button.onclick = () => filterSparks(button.dataset.trendFilter);
        });
        document.querySelectorAll(".spark-card[data-test]").forEach((button) => {
          button.onclick = () => {
            $("ts").value = button.dataset.test;
            chart();
            $("ch").scrollIntoView({ behavior: "smooth", block: "center" });
          };
        });
        document.querySelectorAll(".bp-spark-card").forEach((button) => {
          button.onclick = () => {
            $("bp-ts").value = button.dataset.bpSeries;
            bpChart();
            $("bp-ch").scrollIntoView({ behavior: "smooth", block: "center" });
          };
        });
      }
      function critBanner() {
        const el = $("crit");
        const e = E[E.length - 1];
        const alerts = e ? critChecks(e.v) : [];
        const latestBP = B[B.length - 1];
        if (latestBP) {
          const crisis = latestBP.sys >= 180 || latestBP.dia >= 120;
          const severeLow = latestBP.sys < 90 || latestBP.dia < 60;
          if (crisis || severeLow) {
            const reason = crisis ? "hypertensive crisis range" : "severe low range";
            alerts.push(
              `Blood pressure (${formatBPDate(latestBP.datetime)}): ${latestBP.sys}/${latestBP.dia} mmHg${latestBP.pulse == null ? "" : `, pulse ${latestBP.pulse} bpm`} — ${reason}`,
            );
          }
        }
        if (!alerts.length) {
          el.hidden = true;
          return;
        }
        el.innerHTML = `<strong>Critical values in latest results</strong><ul>${alerts.map((alert) => `<li>${esc(alert)}</li>`).join("")}</ul>`;
        el.hidden = false;
      }
      function render() {
        critBanner();
        bpDash();
        snap();
        spark();
        cmp();
        chart();
        bpChart();
        list();
        bpList();
      }

      function exportBackup() {
        const a = document.createElement("a");
        const url = URL.createObjectURL(
          new Blob([JSON.stringify({ labs: E, bp: B }, null, 1)], {
            type: "application/json",
          }),
        );
        a.href = url;
        a.download = "lab-results.json";
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      }
      ["ex-entry", "ex-dash", "ex-bp"].forEach((id) => {
        $(id).onclick = exportBackup;
      });

      function importBackup(input) {
        const file = input.files[0];
        input.value = "";
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          let data;
          try {
            if (typeof reader.result !== "string") throw new Error("File was not text.");
            data = JSON.parse(reader.result);
          } catch (error) {
            toast("Import failed: choose a valid JSON backup.", "error");
            return;
          }
          const legacy = Array.isArray(data);
          if (
            !legacy &&
            (!data ||
              typeof data !== "object" ||
              !Array.isArray(data.labs) ||
              !Array.isArray(data.bp))
          ) {
            toast("Import failed: backup must contain labs and BP reading lists.", "error");
            return;
          }
          const importedLabs = legacy ? data : data.labs;
          const importedBP = legacy ? B : BPDomain.sanitizeReadings(data.bp);
          const skippedBP = legacy ? 0 : data.bp.length - importedBP.length;
          if (
            !importedLabs.every(
              (entry) =>
                entry &&
                typeof entry === "object" &&
                typeof entry.date === "string" &&
                !Number.isNaN(Date.parse(`${entry.date}T00:00`)) &&
                entry.v &&
                typeof entry.v === "object" &&
                !Array.isArray(entry.v),
            )
          ) {
            toast("Import failed: lab entries must include a valid date and values.", "error");
            return;
          }
          const message = legacy
            ? "Replace current lab results only? Existing BP readings will be kept."
            : "Replace current lab results and blood pressure readings?";
          if (!confirm(message)) return;

          let oldLabs;
          let oldBP;
          try {
            oldLabs = localStorage.getItem("labs");
            if (!legacy) oldBP = localStorage.getItem("bp");
          } catch (error) {
            console.error(error);
            toast("Import failed: this browser could not read the current backup.", "error");
            return;
          }
          try {
            localStorage.setItem("labs", JSON.stringify(importedLabs));
            if (!legacy) localStorage.setItem("bp", JSON.stringify(importedBP));
          } catch (error) {
            try {
              if (oldLabs == null) localStorage.removeItem("labs");
              else localStorage.setItem("labs", oldLabs);
              if (!legacy) {
                if (oldBP == null) localStorage.removeItem("bp");
                else localStorage.setItem("bp", oldBP);
              }
            } catch (restoreError) {
              console.error("Could not restore the previous backup after import failed.", restoreError);
            }
            console.error(error);
            toast("Import failed: this browser could not save the backup.", "error");
            return;
          }
          E = importedLabs;
          E.sort((a, b) => a.date.localeCompare(b.date));
          if (!legacy) {
            B = importedBP;
            sortBP();
          }
          render();
          if (skippedBP)
            toast(
              `Imported backup; skipped ${skippedBP} invalid BP ${skippedBP === 1 ? "reading" : "readings"}.`,
              "warning",
            );
          else toast("Backup imported", "success");
        };
        reader.onerror = () => toast("Import failed: the selected file could not be read.", "error");
        reader.readAsText(file);
      }
      ["im-entry", "im-dash", "im-bp"].forEach((id) => {
        $(id).onchange = (event) => importBackup(event.currentTarget);
      });

      loadBP();
      clearForm();
      clearBPForm();
      save();
      render();
      tab("dash");