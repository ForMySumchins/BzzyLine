import { describe, it, expect } from 'vitest';
import { OfflineRulesAdapter } from '../adapters/offlineRulesAdapter';
import { isOpenNow } from '../domain/hours';
describe('triage hardening', () => {
  it('bare gas mention is not urgent', () => {
    expect(OfflineRulesAdapter.evaluateMessage('Do you service gas furnaces?', false).triageState).not.toBe('safety_urgent');
  });
  it('negated hazard is not urgent', () => {
    expect(OfflineRulesAdapter.evaluateMessage('No gas smell, just need a tune-up', false).triageState).not.toBe('safety_urgent');
  });
  it('real hazard still urgent with reasons/confidence/policy', () => {
    const r = OfflineRulesAdapter.evaluateMessage('I smell gas near my furnace!', false);
    expect(r.triageState).toBe('safety_urgent'); expect(r.reasons.length).toBeGreaterThan(0);
    expect(r.confidence).toBeGreaterThan(0.5); expect(r.policyVersion).toContain('triage-');
  });
});
describe('timezone hours', () => {
  it('open weekday 10am ET, closed 8pm ET and weekend', () => {
    // 2026-12-21 is a Monday; 15:00Z = 10:00 EST, 2026-12-22T01:00Z = Mon 20:00 EST, 2026-12-20 Sun
    expect(isOpenNow('America/New_York', '08:00 - 17:00 EST', new Date('2026-12-21T15:00:00Z'))).toBe(true);
    expect(isOpenNow('America/New_York', '08:00 - 17:00 EST', new Date('2026-12-22T01:00:00Z'))).toBe(false);
    expect(isOpenNow('America/New_York', '08:00 - 17:00 EST', new Date('2026-12-20T15:00:00Z'))).toBe(false);
  });
});
