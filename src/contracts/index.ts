/**
 * Shared contracts v1 — BZZYLine / BeeLine / PhoneCall / HiveGuard.
 * Source: docs/SOURCE-REUSE-AUDIT-001.md §8 step 2 (specify shared contracts
 * before UI or live integration). Product-neutral: no React, no provider SDKs.
 * Existing prototype types in src/types/* remain the offline reference
 * implementation until Step 2 extracts domain logic behind these contracts.
 */
export const CONTRACT_VERSION = '1.0.0' as const;

export type Product = 'bzzyline' | 'beeline';
export type Channel = 'voice' | 'sms' | 'web_chat';
export type ActorRole = 'customer' | 'business_owner' | 'operator' | 'worker' | 'system';

export interface Tenant { id: string; product: Product; displayName: string; }
export interface Actor { id: string; tenantId: string; role: ActorRole; }

export interface ServiceOffering { id: string; label: string; keywords: string[]; }
export interface BusinessProfileV1 {
  id: string; tenantId: string; businessName: string;
  timezone: string; // IANA, e.g. America/Los_Angeles
  hours: { day: 0|1|2|3|4|5|6; open: string; close: string }[]; // HH:MM local
  services: ServiceOffering[]; // replaces HVAC-only TradeCategory assumptions
  disclosures: { aiDisclosure: string; recordingDisclosure: string; emergencyGuidance: string };
  escalation: { humanPhone?: string; afterHoursAction: 'text_back' | 'voicemail' | 'escalate' };
}

export interface ConsentEvidence {
  id: string; tenantId: string; subjectRef: string; // phone/email hash or id, never raw in logs
  purpose: 'contact_capture' | 'sms_followup' | 'recording' | 'callback';
  granted: boolean; grantedAt?: string; revokedAt?: string;
  method: 'verbal_disclosed' | 'checkbox' | 'sms_keyword' | 'signed';
  disclosureVersion: string;
}

export type TriageStateV1 = 'safety_urgent' | 'after_hours' | 'routine' | 'unknown';
export interface TriageResult {
  state: TriageStateV1; serviceId?: string; confidence: number; // 0..1
  reasons: string[]; recommendedAction: string; // recommendation only, never authorization
}

export interface Session {
  id: string; tenantId: string; product: Product; channel: Channel;
  startedAt: string; endedAt?: string; disclosureDeliveredAt?: string;
}

export interface InteractionRecord {
  id: string; sessionId: string; tenantId: string; createdAt: string;
  summary: string; triage: TriageResult;
  consentIds: string[]; contactCaptured: boolean;
  fallbackReason?: string;
}

export type QueueStatus = 'pending' | 'reviewed' | 'callback_prepared' | 'archived';
export interface QueueItem {
  id: string; tenantId: string; recordId: string; status: QueueStatus;
  createdAt: string; reviewedAt?: string; reviewerActorId?: string; notes?: string;
}

/** Ants -> Bees / cross-service handoff. Receipt-backed; sender keeps outbox copy. */
export interface HandoffEnvelope {
  id: string; fromTenantId: string; toTenantId: string; createdAt: string;
  kind: 'lead' | 'interaction' | 'booking_request';
  payloadRef: string; // reference, not inline PII
  receipt?: { receivedAt: string; receiverRef: string };
}

/** External commitments require explicit human authorization (README rule 5). */
export interface AuthorizedAction {
  id: string; tenantId: string; kind: 'send_sms' | 'place_call' | 'book' | 'charge';
  authorizedByActorId: string; authorizedAt: string; consentId?: string;
}

export class ContractError extends Error {}

/** Contact details may be captured only with granted, unrevoked consent. */
export function assertContactCaptureAllowed(consents: ConsentEvidence[], now = new Date()): void {
  const ok = consents.some(c => c.purpose === 'contact_capture' && c.granted && !c.revokedAt);
  if (!ok) throw new ContractError('contact capture requires granted consent evidence');
  void now;
}

/** Outbound messaging requires consent + human authorization; a triage
 *  recommendation alone never authorizes an external commitment. */
export function assertOutboundAllowed(action: AuthorizedAction, consents: ConsentEvidence[]): void {
  if (!action.authorizedByActorId) throw new ContractError('outbound action requires human authorization');
  if (action.kind === 'send_sms') {
    const ok = consents.some(c => c.id === action.consentId && c.purpose === 'sms_followup' && c.granted && !c.revokedAt);
    if (!ok) throw new ContractError('SMS requires granted, unrevoked sms_followup consent');
  }
}

export function isValidTriage(t: TriageResult): boolean {
  return t.confidence >= 0 && t.confidence <= 1 && t.reasons.length > 0;
}
