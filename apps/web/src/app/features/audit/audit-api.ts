import { Injectable, inject } from '@angular/core';
import type { AuditPage, AuditSearch, GuidanceAuditDetail } from '../../../../../../libs/contracts/src';
import { StudioApi } from '../../core/studio-api';

@Injectable({ providedIn: 'root' })
export class AuditApi {
  private readonly api = inject(StudioApi);

  guidanceDetail(id: string) {
    return this.api.request<GuidanceAuditDetail>('/audit/' + encodeURIComponent(id));
  }

  remove(id: string) {
    return this.api.request<void>('/audit/' + encodeURIComponent(id), { method: 'DELETE' });
  }

  search(input: AuditSearch) {
    const query = new URLSearchParams({
      query: input.query,
      page: String(input.page),
      pageSize: String(input.pageSize),
      sort: input.sort,
      direction: input.direction,
    });
    if (input.stage) query.set('stage', input.stage);
    if (input.activityKind) query.set('activityKind', input.activityKind);
    return this.api.request<AuditPage>('/audit?' + query);
  }
}
