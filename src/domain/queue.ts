import type { FieldOperatorQueueItem } from '../types/fieldOperator';
import type { MantisInteractionRecord } from '../types/mantis';
export const MOCK_PROVIDER_STATUS = {
  adapterName: 'OfflineConciergeAdapter / MockProviderAdapter',
  isOfflineMode: true, networkCallsPrevented: true, credentialsUsed: 'NONE' as const,
  statusMessage: 'Local-only mock queue. Zero outbound telephony/API calls executed.',
};
/** Sync queue to records: update existing by id (preserving review state),
 *  add new, drop removed — so app reset actually clears the queue.
 *  Fixes SOURCE-REUSE-AUDIT-001 §5 queue synchronization/reset. */
export function syncQueue(prev: FieldOperatorQueueItem[], records: MantisInteractionRecord[]): FieldOperatorQueueItem[] {
  const byId = new Map(prev.map(i => [i.record.id, i]));
  return records.map(record => {
    const existing = byId.get(record.id);
    return existing ? { ...existing, record } : { record, reviewStatus: 'pending' as const, mockProviderStatus: MOCK_PROVIDER_STATUS };
  });
}
