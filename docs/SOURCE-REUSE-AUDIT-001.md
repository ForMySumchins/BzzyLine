# SOURCE-REUSE-AUDIT-001 — BZZYLine / BeeLine

**Status:** Evidence-based source audit; recommendations only  
**Audited ref:** `docs/bzzyline-beeline-product-readme-20261219`  
**Audit date:** 2026-12-19  
**Scope:** Existing `src/` implementation, types, fixtures, tests, and package configuration  
**Code changes:** None. This document does not authorize or perform a source rewrite.

## 1. Executive finding

The existing application contains useful, concrete interaction mechanics. It is not merely disposable mock UI. The strongest reusable material is the separation of a customer-facing intake experience from an operator review queue, business-configurable phrasing, explicit consent gating, deterministic triage, normalized interaction records, and local review actions.

However, the current implementation is a narrow HVAC/offline prototype. It is not a production receptionist, live communications service, dispatch system, worker marketplace, or complete BeeLine experience. Reuse should be incremental and contract-led.

**Recommendation:** retain the source tree. Extract and harden its reusable domain mechanics behind product-neutral contracts, then build distinct BZZYLine and BeeLine experiences over shared services. Do not rename the existing contractor dashboard into BeeLine or treat its current data model as the final shared schema.

## 2. Repository evidence

The audited source tree contains:

- `src/App.tsx`
- `src/components/ConciergeView.tsx`
- `src/components/ContractorDashboard.tsx`
- `src/adapters/offlineConciergeAdapter.ts`
- `src/adapters/offlineRulesAdapter.ts`
- `src/fixtures/ucdFixtures.ts`
- `src/types/concierge.ts`
- `src/types/fieldOperator.ts`
- `src/types/mantis.ts`
- `src/types/ucd.ts`
- Six test files under `src/tests/`
- React 19, TypeScript, Vite 6, Tailwind CSS 4, and Vitest 3 in `package.json`

The app is explicitly labelled offline/sandboxed in its UI. The adapter comments and tests state that the current path uses no network calls, credentials, or third-party APIs. The tests are useful evidence of intended local behavior, not evidence of production integrations.

## 3. Reuse classification

| Existing path / mechanic | Classification | Recommendation |
| --- | --- | --- |
| `src/components/ConciergeView.tsx` | **Reuse with adaptation** | Preserve the conversation/intake, disclosure, structured-view, visible fallback, and consent-gated contact-capture interaction patterns. Separate UI from business logic and replace HVAC-specific copy and assumptions with product configuration. |
| `src/components/ContractorDashboard.tsx` | **Reuse with adaptation** | Preserve the operator-review pattern, urgency filtering, review status, evidence summary, and local callback-preparation concept. Do not call this BeeLine: its current actor is a contractor/business operator. Create distinct worker-facing BeeLine workflows. |
| `src/adapters/offlineRulesAdapter.ts` | **Reference implementation; extract reusable pattern** | Keep deterministic rule evaluation as a local fallback/test adapter. Move rule definitions behind versioned policy/configuration and test false positives, false negatives, precedence, and escalation. Do not use the current HVAC keyword rules as a general production triage engine. |
| `src/adapters/offlineConciergeAdapter.ts` | **Reuse with adaptation** | Preserve the offline adapter boundary, response-message abstraction, disclosure injection, and normalized record output. Replace direct wall-clock/random ID generation and keep provider/runtime concerns behind explicit interfaces. |
| `src/types/mantis.ts` | **Reuse concept; revise schema** | Preserve the normalized interaction/evidence-record idea. Expand into a versioned event/interaction contract with provenance, actor/tenant scope, consent evidence, timestamps, lifecycle state, and explicit authorization. Current fields are HVAC-centric and insufficient as the final canonical model. |
| `src/types/ucd.ts` | **Reuse concept; revise schema** | Preserve the per-business configuration boundary and configurable tone/phrasing. Add schema versioning, tenant identity, validated operating-hours/timezone semantics, capability configuration, policy references, and safe defaults. Do not treat mock contact values or a boolean `isCurrentlyOpen` as production configuration. |
| `src/types/fieldOperator.ts` | **Reuse with adaptation** | Preserve queue-item/review-state concepts. Separate business operator and independent worker roles, permissions, assignment, acceptance, and handoff state. Worker sovereignty must be enforced by authorization rules, not merely UI labels. |
| `src/types/concierge.ts` | **Reuse with adaptation** | Preserve message and scenario abstractions. Add conversation/session identity, message provenance, structured content, and policy/consent references as required by the shared contract. |
| `src/fixtures/ucdFixtures.ts` | **Keep as test/demo fixtures** | Preserve seeded scenarios and contrasting business-personality examples. Clearly mark all organizations, contact details, hours, and records as synthetic. Add worker-oriented and non-HVAC fixtures later. |
| `src/tests/consent.test.tsx` | **Preserve and expand** | Retain consent-gating coverage. Add revocation, purpose limitation, consent scope, timestamp/provenance, stale consent, and proof that data is not exposed after revocation. |
| `src/tests/disclosure.test.tsx` | **Preserve and expand** | Retain explicit AI-disclosure assertion. Test disclosure across all entry points, retries, handoffs, and product personas. |
| `src/tests/triage.test.ts` | **Preserve as baseline; expand substantially** | Retain deterministic examples. Add adversarial/ambiguous language, negation, context, language variation, overlapping triggers, and policy escalation tests. |
| `src/tests/offlineAdapter.test.ts` | **Preserve and expand** | Retain the no-network offline guarantee. Add adapter contract tests and explicit tests for any future provider adapters. |
| `src/tests/personality.test.ts` | **Preserve** | Retain the separation between phrasing/personality and triage outcome. Extend to configuration validation and safety-copy invariants. |
| `src/tests/contractorDashboard.test.tsx` | **Preserve and adapt** | Retain operator queue acceptance coverage. Add queue synchronization, clear/reset behavior, consent updates, permissions, and state-transition tests. |
| `src/App.tsx` | **Prototype shell / replace incrementally** | Retain as a runnable demo harness while product routing and state ownership are designed. Remove prototype branding only as part of an approved UI implementation, not as a substitute for architecture. |
| `src/main.tsx`, `src/index.css`, Vite and TypeScript configuration | **Reuse as-is initially** | Keep the current client bootstrap and build tooling unless implementation evidence gives a reason to change them. |
| `package.json` and lockfile | **Reuse as-is initially** | Preserve dependency reproducibility. Reassess dependencies when new capabilities are actually specified. |

## 4. High-value mechanics to carry forward

1. **Disclosure-first interaction:** the initial assistant greeting includes an explicit AI disclosure.
2. **Consent-gated contact capture:** contact fields are disabled until the user explicitly consents.
3. **Configurable business voice:** the same triage result can be expressed through different business phrasing.
4. **Deterministic offline triage:** rule evaluation can be exercised without a model provider or network.
5. **Normalized interaction record:** the conversation produces a structured record that an operator can review.
6. **Human-review queue:** records can be filtered and moved through local review states.
7. **Visible fallback paths:** callback, message, and emergency guidance are represented as distinct interaction paths.
8. **Offline-first testability:** core demo mechanics can be tested without external credentials or paid APIs.

These mechanics are candidates for shared service patterns. Their current implementations are not yet sufficiently robust to serve as production contracts.

## 5. Defects and gaps discovered during source inspection

These are observed code-level issues or limitations, not hypothetical future requirements.

### Queue synchronization and reset

- `ContractorDashboard.tsx` adds newly observed records but does not replace an existing queue item when the same record ID is updated. Later consent/contact updates from `ConciergeView` can therefore fail to propagate into an existing queue item.
- `App.tsx` clears the captured-record array on reset, but the dashboard's queue effect only adds records and returns prior state when no new records arrive. The visible queue can therefore survive the app-level reset.
- Queue review state is component-local and disappears on remount; there is no durable persistence contract. That is acceptable for a demo but must be explicit.

### Consent and record lifecycle

- Consent can be toggled after a record exists, and the record is updated locally. The current model does not capture consent purpose/version or a durable audit trail.
- Records created while consent is already checked set `consentGiven`, but the adapter's normal record construction does not set `consentTimestamp`. Timestamp behavior is therefore inconsistent.
- Contact fields remain in component state after consent is revoked, even though the updated record hides them. A production implementation needs an explicit retention/clearing policy and tests for all copies of the data.
- The UI language sometimes says data is blocked until consent, but the conversation/request text itself is still captured in local component state and the record. The exact boundary between necessary interaction processing and optional contact-data collection needs to be specified.

### Fallback actions

- The callback and message fallback buttons update a local `fallbackReason`; they do not invoke a real callback, send a message, or create a durable work item.
- The message fallback says it logs a message, but it does not add a separate message payload to the record.
- A fallback action can be selected before any interaction record exists; in that case, the handler marks the local UI submitted without creating a queue record.
- `fallbackSubmitted` is shared across fallback types and is not reset when switching between paths, so the submitted state can leak between options.

### Triage and business configuration

- Triage is based on simple substring keyword matching. It has no negation handling, contextual disambiguation, confidence calibration, localization, or policy-version field.
- The word `gas` anywhere in a message triggers urgent safety handling; this can create false positives. Conversely, unlisted hazard descriptions can be missed.
- The safety rule maps several different triggers to a generic HVAC category unless the literal word `gas` appears.
- After-hours evaluation uses a passed override or a static `isCurrentlyOpen` boolean. The configured timezone and weekday-hours string are not used to calculate current operating status.
- Fixture timezone, displayed hours, and business identity are synthetic and must not be reused as real customer configuration.

### Application lifecycle and scope

- Selecting the already-selected scenario again may not trigger a new React state change, so it may not replay the scenario.
- The app is a single demo shell with a business-profile selector and paired customer/operator panes. It does not establish multi-tenant routing, user authentication, account isolation, worker enrollment, worker availability, or live service integration.
- The current contractor dashboard is a business/operator queue. It is not an independent-worker product experience and must not be relabelled as BeeLine without a distinct worker workflow and authority model.

## 6. Product mapping

### BZZYLine

Strongest direct fit:
- Customer-facing conversation/intake patterns from `ConciergeView`.
- AI disclosure and consent-gated optional contact capture.
- Business profile/personality configuration from UCD.
- Deterministic local triage as a fallback/reference implementation.
- Mantis-style normalized interaction records.
- Business operator review queue and human callback preparation.

Required adaptation:
- Replace HVAC-only fields and copy with configurable business/service schemas.
- Introduce tenant-safe configuration and data boundaries.
- Define how BZZYLine hands off to PhoneCall and other shared services.
- Separate recommendation/preparation from authorized execution.
- Add robust safety policy and human escalation.

### BeeLine

Potentially reusable foundation:
- Conversation/message abstractions.
- Consent and disclosure patterns.
- Normalized interaction records and event provenance.
- Queue/review mechanics, after adapting the actor and authorization model.
- Offline adapter and test-fixture strategy.

Not present in the audited source:
- Worker-controlled enrollment and consent lifecycle.
- Worker profile/capability/availability model.
- Worker opportunity discovery and matching.
- Worker acceptance/refusal/withdrawal controls.
- Worker-owned communications and coordination workflows.
- Worker-specific privacy, permissions, and account boundaries.

**Important:** the contractor/operator dashboard is not a BeeLine implementation. BeeLine needs its own worker-facing product surface and sovereignty rules. Shared mechanics may be reused, but business and worker authorities must remain separate.

## 7. Architecture reconciliation required before implementation

The repository's existing `AGENTS.md` says to preserve a jobs-first trades platform and describes CallShield/PhoneCall as a subsystem, while the current README and product direction describe BZZYLine as the business-facing receptionist and BeeLine as the independent-worker-facing product. These statements may be compatible, but the authoritative product hierarchy and naming must be reconciled in an approved architecture decision before major source changes.

The audit therefore treats:
- BZZYLine and BeeLine as distinct product experiences, per the current product direction.
- PhoneCall as shared runtime/subsystem, not a separate customer-facing product.
- The jobs-first trades-platform instruction in `AGENTS.md` as an existing repository constraint that remains in force until an authorized decision updates it.

No existing instruction or architecture was silently superseded by this audit.

## 8. Recommended implementation sequence

1. **Approve product boundary and terminology.** Reconcile the repository's jobs-first platform instruction with the BZZYLine/BeeLine product hierarchy and identify the canonical owner of shared services.
2. **Specify shared contracts.** Define conversation/session, interaction record, consent evidence, triage result, business configuration, actor/tenant identity, queue item, and authorized handoff contracts.
3. **Harden existing mechanics.** Fix queue synchronization/reset, consent lifecycle, fallback semantics, scenario replay, ID/time generation, and deterministic triage limitations.
4. **Extract shared domain logic.** Keep offline adapters as test/reference implementations behind stable interfaces. Avoid binding product rules to React components.
5. **Build BZZYLine on the preserved intake/operator mechanics.** Replace HVAC-only assumptions with configurable business/service profiles.
6. **Build BeeLine as a separate worker experience.** Implement worker enrollment, availability, discovery, acceptance/refusal, and communication authority as its own workflows.
7. **Integrate shared services only against approved contracts.** PhoneCall, the BZZY Inference Engine, and HiveGuard remain explicit shared dependencies; no live integration is implied by this audit.
8. **Run and record checks.** Execute the existing test/build scripts and add acceptance tests for each approved change. Record exact commit and test evidence.

## 9. Implementation accountability

| Stage | Status |
| --- | --- |
| Proposed | Reuse audit and implementation sequence proposed |
| Approved | Existing product direction is recorded in conversation context; this audit itself is not an approval of new implementation |
| Specified | Source-reuse findings documented; detailed service contracts remain open |
| Coded | No source code changed |
| Tested | Not run as part of this read-only audit |
| Merged | Not applicable; audit document is on the existing documentation PR branch |
| Deployed | Not applicable |
| Verified | Source files inspected on the audited Git ref; runtime behavior not independently executed |

## 10. Files reviewed

- `AGENTS.md`
- `README.md`
- `package.json`
- `vite.config.ts`
- `tsconfig.json`
- `src/App.tsx`
- `src/main.tsx`
- `src/components/ConciergeView.tsx`
- `src/components/ContractorDashboard.tsx`
- `src/adapters/offlineConciergeAdapter.ts`
- `src/adapters/offlineRulesAdapter.ts`
- `src/fixtures/ucdFixtures.ts`
- `src/types/concierge.ts`
- `src/types/fieldOperator.ts`
- `src/types/mantis.ts`
- `src/types/ucd.ts`
- `src/tests/consent.test.tsx`
- `src/tests/contractorDashboard.test.tsx`
- `src/tests/disclosure.test.tsx`
- `src/tests/offlineAdapter.test.ts`
- `src/tests/personality.test.ts`
- `src/tests/triage.test.ts`

**Audit conclusion:** preserve and evolve the existing implementation. The prototype contains reusable mechanics, but product-specific authority, data contracts, consent semantics, queue lifecycle, and worker sovereignty need explicit design and implementation before production claims are justified.
