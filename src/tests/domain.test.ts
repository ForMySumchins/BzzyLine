import { describe, it, expect } from 'vitest';
import { syncQueue } from '../domain/queue';
import { applyConsent } from '../domain/consent';
const rec = (id: string, consentGiven = false) => ({ id, timestamp:'t', businessId:'b', businessName:'B', tradeCategory:'general_inquiry' as const, urgencyState:'routine_estimate' as const, requestSummary:'s', userMessages:[], consentGiven, fallbackReason:'f', recommendedAction:'a', tradeQualificationNotes:[] });
describe('domain queue/consent', () => {
  it('sync updates existing, preserves review state, reset clears', () => {
    const q1 = syncQueue([], [rec('1')]); q1[0].reviewStatus = 'reviewed';
    const q2 = syncQueue(q1, [rec('1', true)]);
    expect(q2[0].record.consentGiven).toBe(true); expect(q2[0].reviewStatus).toBe('reviewed');
    expect(syncQueue(q2, [])).toEqual([]);
  });
  it('consent grant stamps timestamp, revoke clears contact', () => {
    const g = applyConsent(rec('1'), true, { fullName:'A' }, new Date('2026-12-20T00:00:00Z'));
    expect(g.consentTimestamp).toBe('2026-12-20T00:00:00.000Z'); expect(g.contactDetails?.fullName).toBe('A');
    const r = applyConsent(g, false, { fullName:'A' });
    expect(r.contactDetails).toBeUndefined(); expect(r.consentTimestamp).toBeUndefined();
  });
});
