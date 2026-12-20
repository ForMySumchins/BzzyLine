import type { ContactFields, MantisInteractionRecord } from '../types/mantis';
/** Apply consent state to a record. Grant always stamps consentTimestamp;
 *  revoke clears contact details from the record. Caller must also clear
 *  component contact state. Fixes audit §5 consent lifecycle. */
export function applyConsent(record: MantisInteractionRecord, granted: boolean, contact: Partial<ContactFields>, now = new Date()): MantisInteractionRecord {
  return { ...record, consentGiven: granted,
    consentTimestamp: granted ? (record.consentTimestamp ?? now.toISOString()) : undefined,
    contactDetails: granted ? contact : undefined };
}
export const EMPTY_CONTACT: ContactFields = { fullName: '', phoneNumber: '', email: '', serviceAddress: '' };
