import { ApplicationError } from '../application-error';
import type { AuditPage, AuditSearch } from '../../../../libs/contracts/src/index';

export interface AuditRecords {
  removeUnlinked(id: string): Promise<boolean>;
  list(search: AuditSearch): Promise<AuditPage>;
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
}
