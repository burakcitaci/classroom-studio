import { ChangeDetectionStrategy, signal, Component, inject, resource } from '@angular/core';
import { interfaceLocale } from '../../core/i18n/locale';
import { ui } from '../../core/i18n/ui-messages';
import { HlmButton } from '../../shared/helm/hlm-button';
import { HlmCard } from '../../shared/helm/hlm-card';
import { PageHeader, Skeleton, StatusBadge } from '../../shared/studio-ui';
import { ClassroomsApi } from '../classrooms/classrooms-api';
import { CreateDocument } from '../documents/create-document';
import { DocumentsApi } from '../documents/documents-api';
import { WorkspaceStore } from '../workspace/workspace-store';

@Component({
  selector: 'studio-today-page',
  imports: [CreateDocument, PageHeader, HlmButton, HlmCard, Skeleton, StatusBadge],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './today-page.html',
  styleUrl: './today-page.css',
})
export class TodayPage {
  private readonly classes = inject(ClassroomsApi);
  private readonly documents = inject(DocumentsApi);
  protected readonly showCreate = signal(false);
  protected readonly vm = inject(WorkspaceStore);
  protected readonly ui = ui;
  protected readonly parseDate = Date.parse;
  protected readonly date = new Intl.DateTimeFormat(interfaceLocale, { dateStyle: 'full' });
  protected readonly schedule = resource({
    loader: async () => {
      const now = new Date();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const day = String(now.getDate()).padStart(2, '0');
      const today = [now.getFullYear(), month, day].join('-');
      const classes = (await this.classes.list()).filter(item => !item.archived);
      const scheduled = classes.filter(item => item.lessonCount);
      const schedules = await Promise.allSettled(scheduled.map(item => this.classes.detail(item.id)));
      const details = schedules.flatMap(result => result.status === 'fulfilled' ? [result.value] : []);
      const lessons = details
        .flatMap(({ classroom, lessons }) =>
          lessons.flatMap(lesson => lesson.date && lesson.date >= today ? [{ classroom, lesson, day: lesson.date }] : []),
        )
        .sort((a, b) => a.day.localeCompare(b.day) || a.classroom.title.localeCompare(b.classroom.title, interfaceLocale));
      return {
        now,
        incomplete: details.length < scheduled.length,
        classes,
        today: lessons.filter(item => item.day === today),
        next: lessons.find(item => item.day !== today),
      };
    },
  });

  protected readonly recent = resource({
    loader: async () => {
      const query = new URLSearchParams({ page: '1', pageSize: '6', sort: 'updated', direction: 'descending' });
      const page = await this.documents.search(query);
      return Promise.all(page.items.map(async item => {
        try {
          const activity = await this.documents.activity(item.id);
          const reviews = activity.submissions?.filter(revision => revision.waiting > 0) ?? [];
          const waiting = reviews.reduce((sum, revision) => sum + revision.waiting, 0);
          return { item, waiting, version: reviews[0]?.revisionId };
        } catch {
          return { item, waiting: null, version: undefined };
        }
      }));
    },
  });

  protected async openRecent(id: string, planning: boolean, version?: string) {
    await this.vm.open(id, version ? 'submissions' : planning ? 'brief' : 'editor', true);
    if (version && this.vm.doc?.id === id && this.vm.tab === 'submissions') {
      const revision = this.vm.revisions.find(item => item.id === version);
      if (revision) this.vm.openSubmissions(revision);
    }
  }
}
