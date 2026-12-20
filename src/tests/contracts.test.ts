import { describe, it, expect } from 'vitest';
import { assertContactCaptureAllowed, assertOutboundAllowed, isValidTriage, ContractError, type ConsentEvidence } from '../contracts';
const consent = (p: Partial<ConsentEvidence>): ConsentEvidence => ({ id:'c1', tenantId:'t1', subjectRef:'h1', purpose:'contact_capture', granted:true, method:'checkbox', disclosureVersion:'1', ...p });
describe('contracts v1 gates', () => {
  it('blocks contact capture without consent', () => {
    expect(() => assertContactCaptureAllowed([])).toThrow(ContractError);
    expect(() => assertContactCaptureAllowed([consent({})])).not.toThrow();
    expect(() => assertContactCaptureAllowed([consent({ revokedAt:'2026-12-20T00:00:00Z' })])).toThrow(ContractError);
  });
  it('blocks SMS without matching unrevoked consent, allows with it', () => {
    const a = { id:'a1', tenantId:'t1', kind:'send_sms' as const, authorizedByActorId:'op1', authorizedAt:'2026-12-20T00:00:00Z', consentId:'c2' };
    expect(() => assertOutboundAllowed(a, [])).toThrow(ContractError);
    expect(() => assertOutboundAllowed(a, [consent({ id:'c2', purpose:'sms_followup' })])).not.toThrow();
  });
  it('validates triage confidence and reasons', () => {
    expect(isValidTriage({ state:'routine', confidence:0.9, reasons:['keyword'], recommendedAction:'text back' })).toBe(true);
    expect(isValidTriage({ state:'routine', confidence:2, reasons:[], recommendedAction:'' })).toBe(false);
  });
});
