# Engineering Log — every change, and why
Rule (owner, 2026-12-20): every change gets an entry here — what, why, source, evidence, what is still not verified. Newest first.

## 2026-12-30 — PR #10 missed-call text-back skeleton, mock carrier (this change)
- What: `src/domain/missedCall.ts` (carrier-agnostic missed-call event, text-back decision: standing owner authorization required, suppression/STOP always wins, duplicate callIds idempotent, AI disclosure + STOP language appended), `src/adapters/mockCarrier.ts` (records would-be sends, zero network/credentials), 3 tests.
- Why: Step 3 smallest sellable slice from the 2026-12-20 master prompt route; buildable offline before carrier pick (Telnyx vs Twilio) and A2P 10DLC, which remain owner decisions before anything live. Inbound-only: responds to caller-initiated missed calls, never cold outbound.
- Evidence: see PR body. Not verified: real carrier webhook shapes, 10DLC registration, number provisioning, delivery receipts.

## 2026-12-20 — PR #9 triage + timezone hours (this change)
- What: `src/domain/triage.ts` (hazard-context + negation safety detection, policy version, confidence/reasons on every result), `src/domain/hours.ts` (after-hours computed from business timezone + weekday hours), wired into both adapters; 4 new tests; `offlineAdapter.test.ts` now passes explicit not-after-hours override.
- Why: [SOURCE-REUSE-AUDIT-001](SOURCE-REUSE-AUDIT-001.md) §5 — bare "gas" triggered urgent false positives; static `isCurrentlyOpen` ignored configured timezone/hours. Test change is intentional: Sunday/timezone now correctly yields after-hours.
- Evidence: see PR body (test/build counts). Not verified: real-world hazard phrasing coverage; weekend hours are assumed closed until BusinessProfileV1 hours are adopted.

## 2026-12-20 — PR #8 domain queue/consent (merged, Main 79f6936)
- What: extracted `src/domain/queue.ts` + `src/domain/consent.ts`; queue updates by ID preserving review state, reset clears; consent grant stamps timestamp, revoke clears contact in record + component state; fallback submitted state resets per type.
- Why: audit §5 queue synchronization/reset, consent lifecycle, fallback leak. Evidence: 13/13 tests, build pass.

## 2026-12-20 — PR #7 contracts v1 (merged, Main 1d98186)
- What: `src/contracts/index.ts` shared contracts + consent/SMS authorization gates, `docs/CONTRACTS-001.md`, 3 tests.
- Why: audit §8 step 2, contracts before UI/integration; README rule that AI recommendations never create external commitments. Evidence: 11/11 tests, build pass.

## 2026-12-20 — PR #6 branch reconciliation (merged, Main cd08ecd)
- What: brought Antigravity workflow from stale default branch into Main (1 file, +76).
- Why: default branch was `jules-…`, clones got old code; its only unique content was that workflow. Evidence: Main tests 8/8 + build before merge. Still pending: owner sets Main as default branch in Settings → Branches.

## 2026-12-20 — PRs #4/#5 product README + source-reuse audit (merged into Main e7f7759)
- What: BZZYLine/BeeLine product boundaries, verified-vs-planned split, reuse audit with defects (§5) and sequence (§8).
- Why: establish authority before coding; every later PR cites these.
