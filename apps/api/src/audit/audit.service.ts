import { ApplicationError } from '../application-error';
import type { AuditPage, AuditSearch, GuidanceAuditDetail } from '../../../../libs/contracts/src/index';

export interface AuditRecords {
  removeUnlinked(id: string): Promise<boolean>;
  list(search: AuditSearch): Promise<AuditPage>;
  guidanceDetail(id: string): Promise<GuidanceAuditDetail | undefined>;
}

export class AuditService {
  constructor(private readonly records: AuditRecords) {}

  async remove(id: string) {
    if (!(await this.records.removeUnlinked(id)))
      throw new ApplicationError('conflict', 'Wait for the run to finish. Runs linked to versions, proposals or copies must stay with their documents.');
  }

  list(search: AuditSearch) {
    return this.records.list(search);
  }

  async guidanceDetail(id: string) {
    const detail = await this.records.guidanceDetail(id);
    if (!detail) throw new ApplicationError('missing', 'Activity was not found.');
    return detail;
  }
}
