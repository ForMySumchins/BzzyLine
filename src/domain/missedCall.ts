/**
 * Missed-call text-back decision logic (Step 3, offline skeleton).
 * Carrier-agnostic: a real Telnyx/Twilio webhook normalizes into
 * MissedCallEvent; this module decides, it never sends.
 * Gates (contracts v1): standing owner authorization required, suppression
 * (STOP/opt-out) always wins, duplicate callIds are idempotent no-ops.
 * Inbound-only: this responds to a caller-initiated missed call; it never
 * initiates outbound calls or cold SMS.
 */
export interface MissedCallEvent {
  callId: string; tenantId: string; fromRef: string; // hashed/opaque caller ref
  toNumberRef: string; occurredAt: string; // ISO
}
export interface TextBackConfig {
  businessName: string;
  template: string; // must contain {business}; AI disclosure appended by us
  standingAuthorization?: { authorizedByActorId: string; authorizedAt: string };
}
export type TextBackDecision =
  | { action: 'send_text_back'; toRef: string; body: string; callId: string }
  | { action: 'queue_only'; reason: 'no_standing_authorization'; callId: string }
  | { action: 'suppressed'; reason: 'opted_out'; callId: string }
  | { action: 'duplicate'; callId: string };

export function decideTextBack(
  event: MissedCallEvent,
  config: TextBackConfig,
  opts: { suppressedRefs: ReadonlySet<string>; seenCallIds: ReadonlySet<string> },
): TextBackDecision {
  if (opts.seenCallIds.has(event.callId)) return { action: 'duplicate', callId: event.callId };
  if (opts.suppressedRefs.has(event.fromRef)) return { action: 'suppressed', reason: 'opted_out', callId: event.callId };
  if (!config.standingAuthorization?.authorizedByActorId)
    return { action: 'queue_only', reason: 'no_standing_authorization', callId: event.callId };
  const body = config.template.replaceAll('{business}', config.businessName)
    + ' (Automated text from an AI assistant. Reply STOP to opt out.)';
  return { action: 'send_text_back', toRef: event.fromRef, body, callId: event.callId };
}

/** STOP/opt-out keyword handling for inbound SMS replies. */
export function isOptOutKeyword(text: string): boolean {
  return /^\s*(stop|stopall|unsubscribe|cancel|end|quit)\s*$/i.test(text);
}
