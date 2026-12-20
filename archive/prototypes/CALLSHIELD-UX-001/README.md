# CALLSHIELD-UX-001 — Offline Conversational Concierge UX Slice

> **Historical prototype documentation.** Archived on 2026-12-19 as part of establishing the BZZYLine/BeeLine product-facing repository README. This document preserves the former root README's description of the prototype. It is not the current BZZYLine/BeeLine product specification, and its historical test summary has not been freshly rerun as part of this documentation change.

This repository contains the client-side CallShield concierge experience built for BZZY using BZZY architecture vocabulary:

- **Mantis**: Captured, normalized interaction evidence schema and record management.
- **Universal Client Data (UCD)**: Per-business configuration boundary controlling business personality, tone (formality, warmth, initiative), and trade capabilities.
- **Bzzy Bee Operator Queue**: Contractor/operator-facing review queue, triage status display, and local follow-up handoff.

---

## Offline Boundary & Security Commitments

The historical implementation was documented as operating strictly **100% offline** on the client side:

- **Zero Paid APIs / Credits**: No LLM, OpenAI, Anthropic, or external inference APIs are invoked.
- **Zero Third-Party Accounts / Credentials**: Requires no API keys, accounts, or tokens (`CREDENTIALS: NONE`).
- **No Network Calls or Webhooks**: Provider adapter (`OfflineConciergeAdapter` and `OfflineRulesAdapter`) uses deterministic rules and fixtures only.
- **No Telephony Operations**: No phone calls, SMS sending, call recordings, speech synthesis, or Twilio integrations.
- **Local-Only Review Actions**: Review actions in the Bzzy Bee Operator panel ("Mark Reviewed", "Prepare Callback") update local browser state only without sending external network messages.

---

## Features & Requirements Compliance

1. **Customer-Facing Concierge**
   - Conversational-first hybrid UI with structured intake view option.
   - Initial disclosure identifies as an **"AI assistant"** (and strictly avoids "automated" / "an automated system").
   - Trade-specialized qualification using fictional HVAC reference businesses ("Sumchin Family Heating & Air" and "Apex Precision HVAC").
   - Explicitly avoids claims of binding bookings, remote pricing guarantees, or remote diagnoses.
   - Explicit consent checkbox required prior to enabling sensitive contact detail input fields.
   - Visible fallback paths: Human callback request, message capture, and emergency/safety guidance directing users to local 911 or utility services.

2. **Intake and Triage**
   - Captures normalized Mantis interaction records with request summary, trade/service category, urgency state, consent state, contact fields, and fallback reasons.
   - Deterministic offline rules adapter evaluating three seeded scenarios:
     1. **Safety / Gas Smell (Urgent)** -> `safety_urgent`
     2. **After-Hours AC Outage** -> `after_hours`
     3. **Routine Estimate / Maintenance** -> `routine_estimate`

3. **Bzzy Bee Operator Dashboard**
   - Displays captured interaction queue with triage badges, consent status, and next best action.
   - Displays prominent **Mock Provider Status** banner (`Offline / Sandboxed`).
   - Local-only review actions ("Mark Reviewed", "Prepare Callback").

---

## Historical Run and Test Commands

The former README documented these commands:

```bash
npm install
npm run dev
npm test
npm run build
```

It reported six test suites and eight tests passing at the time that text was written. That is a historical report only; it has not been independently revalidated in this archive operation.

## Historical technology and structure

The former README identified Vite, React, TypeScript, Vitest, Tailwind, and these paths:

- `src/types/`: `ucd.ts`, `mantis.ts`, `fieldOperator.ts`, and `concierge.ts`.
- `src/adapters/`: `offlineRulesAdapter.ts` and `offlineConciergeAdapter.ts`.
- `src/fixtures/`: `ucdFixtures.ts`.
- `src/components/`: `ConciergeView.tsx` and `ContractorDashboard.tsx`.
- `src/tests/`: disclosure, triage, consent, personality, offline-adapter, and dashboard tests.
- `src/App.tsx`, `src/main.tsx`, and `src/index.css`: application shell and styling.

The source tree remains in the repository root pending a separate source-ownership and migration decision. This archive contains documentation only.
