# BZZYLine & BeeLine

**BZZY's conversational service products for businesses and independent workers.**

BZZYLine and BeeLine are two distinct, complementary products built around a shared conversational-services foundation. BZZYLine serves businesses. BeeLine serves independent workers. They share underlying infrastructure where appropriate, but retain separate user experiences, responsibilities, permissions, and product boundaries.

> **Repository status:** This repository contains an existing React/TypeScript application and an offline CallShield concierge prototype. That work is part of the project's usable starting material: its code, interaction patterns, deterministic mechanics, data structures, fixtures, and tests should be inspected and reused wherever they support BZZYLine or BeeLine. The product identity and architecture are being updated; the implementation should evolve from useful existing work rather than be discarded or restarted. The presence of reusable prototype code does not, by itself, establish production readiness.

## Overview

BZZYLine and BeeLine aim to make business and independent-worker communications easier to receive, understand, qualify, coordinate, and hand off.

- **BZZYLine — business-facing:** A conversational receptionist and communications experience for businesses. Its intended scope includes customer-facing intake, request understanding, qualification, triage, and appropriate human handoff.
- **BeeLine — worker-facing:** A reception, coordination, and assistance experience for independent workers. Its intended scope is to help workers manage incoming opportunities and communications while preserving worker choice and control.

The products are related, but they are not interchangeable names for one application. Each product must have a clear audience, consent model, data boundary, and operational authority.

## Why this project exists

The project exists to provide practical, accountable conversational support without confusing an AI-assisted interaction with a completed real-world action. The system should help people understand requests and coordinate next steps while making consent, uncertainty, escalation, and human authority explicit.

The product direction emphasizes:

- Clear disclosure when a person is interacting with an AI assistant.
- Explicit consent before collecting or using sensitive contact information.
- Human review and handoff where judgment or authorization is required.
- Worker sovereignty: BeeLine must not silently enroll workers, accept work, or commit them to obligations.
- Tenant and account isolation across businesses, workers, and their data.
- Evidence-based status reporting: a prepared action is not a sent message, a suggested appointment is not a confirmed booking, and a simulated result is not a live transaction.

## Product and system boundaries

| Name | Responsibility | Product status |
| --- | --- | --- |
| **BZZYLine** | Business-facing receptionist and customer communications product | Product identity established; implementation not verified here |
| **BeeLine** | Independent-worker-facing reception, coordination, and assistance product | Product identity established; implementation not verified here |
| **PhoneCall** | Shared conversational and telephony runtime/infrastructure used by the products | Shared subsystem; live telephony not verified |
| **BZZY Inference Engine** | Shared intelligence and inference capabilities | Architectural component; production integration not verified |
| **HiveGuard** | Protective policy and safety controls, including threat and fraud safeguards | Architectural component; production integration not verified |

PhoneCall is shared infrastructure, not a third customer-facing product. BZZYLine and BeeLine should consume shared services through defined contracts rather than independently duplicating core conversation, policy, or execution logic.

The products must not be represented as live telephone, SMS, dispatch, booking, payment, or messaging services unless the relevant provider integration, authorization path, operational safeguards, and end-to-end behavior have been implemented and verified.

## Intended capabilities

The following describes product scope, not a claim that the current repository implements these capabilities.

### BZZYLine

- Receive and understand inbound business inquiries.
- Gather relevant request details with appropriate disclosure and consent.
- Qualify requests and identify urgency or safety concerns.
- Present clear next steps and route cases to an authorized person.
- Maintain business-specific configuration and tenant boundaries.

### BeeLine

- Help independent workers receive and organize relevant inquiries.
- Support worker-controlled intake, coordination, and follow-up preparation.
- Make availability, participation, and acceptance decisions explicit.
- Preserve worker control over commitments and external actions.
- Keep worker information and activity isolated from unrelated businesses and accounts.

### Shared foundation

- Conversational context and orchestration through PhoneCall.
- Shared inference capabilities through the BZZY Inference Engine.
- Protective policy and safety controls through HiveGuard.
- Explicit authorization, consent, provenance, and auditable handoffs.

Detailed service contracts, event schemas, data models, provider adapters, and deployment topology belong in versioned specifications—not in this overview. They should be linked here once their authoritative repository locations are established.

## Architecture

The target architecture separates product experiences from shared runtime capabilities:

```text
                 BZZYLine                 BeeLine
             (business users)       (independent workers)
                    |                       |
                    +-----------+-----------+
                                |
                    Shared service contracts
                                |
             +------------------+------------------+
             |                  |                  |
          PhoneCall        BZZY Inference       HiveGuard
        shared runtime         Engine          protective policy
             |                  |                  |
             +------------------+------------------+
                                |
                  Authorized integrations and
                    human-controlled execution
```

This is a conceptual boundary diagram, not a verified deployment diagram. Exact service ownership, interfaces, persistence, provider selection, and runtime topology must be established by the architecture specifications and implementation evidence.

### Architectural rules

1. Product-specific experiences remain distinct.
2. Shared capabilities have explicit contracts and a single authoritative owner.
3. Business, worker, and account data remain isolated.
4. Consent and authorization are checked at the point of action, not inferred from conversational intent.
5. AI recommendations do not independently create external commitments.
6. Every integration is labeled as proposed, configured, tested, or production-verified according to evidence.

## Current development status

### Verified in this repository

- A React, TypeScript, and Vite client-side application exists.
- The current package includes Vitest test tooling.
- The existing application includes the offline concierge experience previously documented as `CALLSHIELD-UX-001`.
- Its documented design includes deterministic local rules and fixtures, customer intake and consent flows, triage states, operator review, and local-only follow-up preparation.
- These are candidate building blocks and reference implementations for the new product direction; each should be evaluated for reuse, adaptation, or replacement against approved requirements.

### Not established by this repository

- A production BZZYLine or BeeLine application.
- Live AI inference or paid model-provider integration.
- Live phone calls, SMS, call recording, or telephony provider integration.
- Production messaging, dispatch, booking, payment, or external transaction execution.
- Production authentication, tenant isolation, deployment, monitoring, or operational readiness.
- End-to-end integration between BZZYLine, BeeLine, PhoneCall, the BZZY Inference Engine, and HiveGuard.

Do not interpret the prototype's offline UI, fixtures, or tests as evidence that live integrations or production capabilities exist. Equally, do not discard useful mechanics merely because they originated in the prototype.

## Technology

The current application package manifest confirms the following technologies:

| Area | Current codebase |
| --- | --- |
| Language | TypeScript |
| UI | React 19 |
| Build/dev server | Vite 6 |
| Tests | Vitest 3, Testing Library, jsdom |
| Styling | Tailwind CSS 4 |
| Package manager | npm (lockfile present) |

These are confirmed dependencies of the current client application. The technology choices for additional BZZYLine/BeeLine services remain subject to implementation specifications and repository-level decisions.

## Getting started

The commands below run the **current client application and its offline/local mechanics**. They do not start or validate production telephony, messaging, inference, or other external services.

### Prerequisites

- Node.js compatible with the versions required by the package dependencies.
- npm.

### Install and run

```bash
npm ci
npm run dev
```

Use the local URL printed by Vite.

### Tests and build

```bash
npm test
npm run build
```

These commands exercise/build the current codebase. Test results must be rerun and recorded for the commit being reviewed; historical test output is not proof of current branch health.

### Configuration and credentials

The existing local application is designed to run without provider credentials. Preserve its offline development path. Do not add secrets, real customer data, live provider keys, or production integrations without an approved implementation specification and appropriate secret-management design.

## Repository organization

| Path | Purpose |
| --- | --- |
| `README.md` | Product-facing entry point and current status |
| `AGENTS.md` | Repository workflow, source-provenance, safety, and delivery rules |
| `docs/` | Index for authoritative architecture, specifications, and decisions as they are added |
| `archive/` | Historical documentation and records of the former prototype framing; source code is not archived here |
| `src/` | Existing application source, including reusable intake, consent, triage, deterministic rules, operator-review, UI, fixture, and test mechanics to assess and evolve for BZZYLine/BeeLine |
| `package.json`, `package-lock.json` | Existing prototype scripts and dependency lock |

The `src/` tree is retained as an active source of potentially reusable implementation—not relegated to the archive. Preserve useful code and mechanics, identify what can be carried forward directly, what needs adaptation, and what genuinely needs replacement. Refactor incrementally against the approved BZZYLine/BeeLine specifications; do not perform a wholesale rewrite or discard working behavior without evidence and an explicit decision. The archive contains historical documentation only.

## Documentation

- [Repository agent instructions](AGENTS.md)
- [Documentation index](docs/README.md)
- [Archive index](archive/README.md)
- [CALLSHIELD-UX-001 historical documentation and original scope](archive/prototypes/CALLSHIELD-UX-001/README.md)

The documentation index identifies the authoritative specifications available in this repository. External or workspace documents must not be presented as repository files until they have been reconciled and linked deliberately.

## Testing and verification policy

Every implementation claim must be tied to evidence from the relevant commit.

- **Proposed:** described but not approved.
- **Approved:** owner-approved direction.
- **Specified:** acceptance criteria and contracts are documented.
- **Coded:** source changes are committed.
- **Tested:** relevant automated or manual tests were actually run.
- **Merged:** changes are integrated into the designated branch.
- **Deployed:** a deployment was performed.
- **Verified:** the deployed or integrated behavior was checked against acceptance criteria.

A passing unit test does not by itself establish production readiness, security, provider behavior, or end-to-end integration.

## Contributing and change governance

1. Read `AGENTS.md` and the relevant architecture/specification documents before changing behavior.
2. Identify the target product (BZZYLine or BeeLine), shared subsystem, affected data boundary, and acceptance criteria.
3. Distinguish approved decisions from proposals and historical experiments.
4. Work on a task-specific branch and preserve existing source and provenance.
5. Add or update tests that establish the intended behavior.
6. Report exact commands and results; never claim a test, merge, deployment, or integration that did not occur.
7. Obtain explicit authorization before enabling paid providers, contacting customers or workers, sending external messages, deploying, or changing production data.

## License

No repository license is currently declared. Until an explicit license is added, do not assume that the source is licensed for reuse, redistribution, or commercial modification.

## Acknowledgments

BZZY's product and engineering workstreams, their contributors, and the maintainers of the open-source dependencies listed in the package manifest.
