/** Deterministic safety detection. Fixes audit §5: bare "gas" no longer
 *  triggers urgent; hazard needs context; simple negation suppresses. */
export const TRIAGE_POLICY_VERSION = 'triage-2026-12-20.1';
const HAZARDS = ['rotten egg','carbon monoxide','co alarm','gas leak','smell gas','gas smell','hissing','sparking','smoke','fire'];
const NEGATION = /\b(no|not|never|without|isn't|isnt|don't|dont)\b[^.]{0,24}$/;
export function detectSafety(text: string): { urgent: boolean; reasons: string[]; confidence: number } {
  const t = text.toLowerCase(); const reasons: string[] = [];
  for (const h of HAZARDS) {
    const i = t.indexOf(h); if (i < 0) continue;
    if (NEGATION.test(t.slice(Math.max(0, i - 32), i))) continue;
    reasons.push(`hazard phrase: ${h}`);
  }
  // gas + leak/smell/odor context (either order), not negated
  if (!reasons.length && /\bgas\b/.test(t) && /(leak|smell|odor|hiss)/.test(t) && !/\bno\b[^.]{0,24}\bgas\b/.test(t))
    reasons.push('gas with leak/smell context');
  return { urgent: reasons.length > 0, reasons, confidence: reasons.length ? 0.9 : 0.6 };
}
