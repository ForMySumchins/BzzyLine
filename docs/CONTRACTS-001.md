# CONTRACTS-001 — Shared contracts v1
Status: implemented as types + gate validators in `src/contracts/index.ts`, tests in `src/tests/contracts.test.ts`.
Source: [SOURCE-REUSE-AUDIT-001](SOURCE-REUSE-AUDIT-001.md) §8 step 2; product boundaries in [README](../README.md).
Scope: Tenant, Actor, BusinessProfileV1 (configurable services, replaces HVAC-only assumptions), ConsentEvidence, TriageResult, Session, InteractionRecord, QueueItem, HandoffEnvelope, AuthorizedAction.
Rules enforced in code: contact capture requires granted unrevoked consent; outbound SMS requires matching consent + human authorization; triage recommendations never authorize external commitments.
Not in scope: provider integration, persistence, UI changes, BeeLine workflows. Prototype types in `src/types/*` unchanged until Step 2 extraction.
