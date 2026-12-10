# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Personal family caregiver tracking pre-hemodialysis (Pre-HD) laboratory panels and blood pressure readings for one patient (Father).

## Product Purpose

Replace scattered paper lab printouts and ad-hoc blood pressure notes with one local, glanceable record so abnormal trends, critical values, and 7-day blood pressure patterns are immediately visible before dialysis sessions and doctor reviews.

## Positioning

A zero-account, single-patient Pre-HD care log built around local browser storage, instant out-of-range flagging against the patient's hospital reference ranges, and cross-session comparison without clinics, logins, or cloud sync.

## Operating Context

- Used on desktop and mobile browsers before and after hemodialysis sessions (`Pre-HD Session`, `Post-HD Session`, `Routine`) and during doctor check-ins.
- Current lab reference ranges come from Cagayan de Oro Medical Center (`index.html`).
- Intended as a personal tracking aid ("Not medical advice — review results with the doctor").

## Capabilities and Constraints

- **Confirmed durable constraint:** Data stays strictly browser-only in `localStorage` (`labs` and `bp` keys) with JSON backup export and import; no backend, authentication, or network storage.
- **Lab panel tracking:** 22 analytes across Complete Blood Count, Red Cell Indices, Differential Count, and Clinical Chemistry, with live H/L/OK indicators, critical alerts (Potassium, Hemoglobin, Phosphorus), range-bar snapshot, donut summary, SVG trend chart, sparklines, and 8-date comparison table.
- **Blood pressure & pulse tracking:** Systolic, diastolic, pulse, arm, resting position, session tag, notes, 7-calendar-day trailing average, dual-series SVG chart, and hypertensive crisis / severe-low alerts.
- **Current implementation:** Plain static HTML, CSS, and vanilla JavaScript (`index.html`, `styles.css`, `script.js`, `bp-domain.js`) with Node tests in `bp-domain.test.cjs`.

## Brand Commitments

- **Name:** RenalCare Tracker (`Lab-Results-Tracker`)
- **Header subtitle:** `Pre-HD Protocol · Patient: Father · Hemodialysis care`

## Evidence on Hand

- Implemented application in `index.html`, `styles.css`, `script.js`, `bp-domain.js`, and `bp-domain.test.cjs`.
- No external testimonials, clinical trial data, or multi-patient datasets exist; future work must not fabricate clinical claims or patient metrics.

## Product Principles

1. **Local privacy by default:** Keep all patient records in the browser with reliable JSON backup and restore.
2. **Clarity under stress:** Surface out-of-range and critical values immediately without requiring interpretation of dense printouts.
3. **Fast session entry:** Logging a new lab panel or blood pressure reading on mobile or desktop takes minimal friction.
4. **Honest medical framing:** Present recorded data and reference ranges clearly without substituting for clinical judgment.

## Accessibility & Inclusion

- Semantic landmarks, skip link, keyboard-navigable ARIA tabs, explicit form error announcements (`aria-live`, `aria-invalid`, `aria-describedby`), high-contrast alerts, and mobile safe-area support.
