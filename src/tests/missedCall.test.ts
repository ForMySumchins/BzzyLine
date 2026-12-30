import { describe, it, expect } from 'vitest';
import { decideTextBack, isOptOutKeyword } from '../domain/missedCall';
import { MockCarrier } from '../adapters/mockCarrier';
const ev = { callId:'c1', tenantId:'t1', fromRef:'caller1', toNumberRef:'biz1', occurredAt:'2026-12-30T20:00:00Z' };
const cfg = { businessName:'Baja King', template:'Sorry we missed your call at {business}. How can we help?', standingAuthorization:{ authorizedByActorId:'owner1', authorizedAt:'2026-12-30T00:00:00Z' } };
describe('missed-call text-back', () => {
  it('sends with disclosure + STOP language when authorized', () => {
    const d = decideTextBack(ev, cfg, { suppressedRefs:new Set(), seenCallIds:new Set() });
    expect(d.action).toBe('send_text_back');
    if (d.action==='send_text_back') { expect(d.body).toContain('Baja King'); expect(d.body).toContain('AI assistant'); expect(d.body).toContain('STOP'); }
  });
  it('suppression and duplicates win; no authorization queues only', () => {
    expect(decideTextBack(ev, cfg, { suppressedRefs:new Set(['caller1']), seenCallIds:new Set() }).action).toBe('suppressed');
    expect(decideTextBack(ev, cfg, { suppressedRefs:new Set(), seenCallIds:new Set(['c1']) }).action).toBe('duplicate');
    expect(decideTextBack(ev, { ...cfg, standingAuthorization:undefined }, { suppressedRefs:new Set(), seenCallIds:new Set() }).action).toBe('queue_only');
  });
  it('mock carrier records once, STOP keyword detected', () => {
    const m = new MockCarrier(cfg);
    m.handleMissedCall(ev); m.handleMissedCall(ev);
    expect(m.sent.length).toBe(1);
    expect(isOptOutKeyword(' STOP ')).toBe(true); expect(isOptOutKeyword('stop by later')).toBe(false);
  });
});
