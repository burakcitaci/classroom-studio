import type { AuditPage, AuditSearch } from '../../../../libs/contracts/src/index';

export interface AuditRecords {
  list(search: AuditSearch): Promise<AuditPage>;
}

export class AuditService {
  constructor(private readonly records: AuditRecords) {}

  list(search: AuditSearch) {
    return this.records.list(search);
  }
}
