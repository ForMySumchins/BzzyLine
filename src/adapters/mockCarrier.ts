import { decideTextBack, type MissedCallEvent, type TextBackConfig, type TextBackDecision } from '../domain/missedCall';
/** Offline carrier stand-in: records would-be sends, zero network/credentials.
 *  A real carrier adapter implements the same surface after owner picks
 *  Telnyx vs Twilio + A2P 10DLC registration. */
export class MockCarrier {
  sent: { toRef: string; body: string; callId: string }[] = [];
  private seen = new Set<string>();
  constructor(private config: TextBackConfig, private suppressed = new Set<string>()) {}
  handleMissedCall(event: MissedCallEvent): TextBackDecision {
    const decision = decideTextBack(event, this.config, { suppressedRefs: this.suppressed, seenCallIds: this.seen });
    this.seen.add(event.callId);
    if (decision.action === 'send_text_back') this.sent.push({ toRef: decision.toRef, body: decision.body, callId: decision.callId });
    return decision;
  }
  suppress(ref: string) { this.suppressed.add(ref); }
}
