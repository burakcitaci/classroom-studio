import { ApiError } from '../../core/studio-api';
import { Notifications } from '../../core/notifications';
import { ChangeDetectionStrategy, Component, inject, input, output, signal, DestroyRef } from '@angular/core';
import { ui } from '../../core/i18n/ui-messages';
import { HlmButton } from '../helm/hlm-button';
import { Icon } from '../icon/icon';
import { TeacherDialog } from '../teacher-dialog/teacher-dialog';
import type { TableRecord } from './data-table';

@Component({
  selector: 'studio-bulk-delete',
  imports: [TeacherDialog, HlmButton, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './bulk-delete.html',
})
export class BulkDelete<Row extends TableRecord> {
  readonly items = input.required<readonly Row[]>();
  readonly label = input.required<string>();
  readonly description = input.required<string>();
  readonly remove = input.required<(row: Row) => Promise<void>>();
  readonly identify = input<(row: Row) => string>(row => row.title);
  readonly disabled = input(false);
  readonly removed = output<readonly Row[]>();

  private readonly destroy = inject(DestroyRef);
  private readonly notifications = inject(Notifications);
  protected readonly ui = ui;
  protected readonly targets = signal<readonly Row[]>([]);
  protected readonly busy = signal(false);
  protected readonly errors = signal(new Map<string, string>());
  readonly busyChange = output<boolean>();

  protected confirm() {
    this.errors.set(new Map());
    this.targets.set([...this.items()]);
  }

  protected async deleteConfirmed() {
    if (this.busy() || this.disabled() || !this.targets().length) return;
    this.busy.set(true);
    this.busyChange.emit(true);
    const errors = new Map<string, string>();
    const deleted: Row[] = [];
    const failed: Row[] = [];
    const remove = this.remove();
    for (const row of this.targets()) {
      if (this.destroy.destroyed) return;
      try {
        await remove(row);
        deleted.push(row);
      } catch (error) {
        errors.set(row.id, error instanceof ApiError ? error.message : ui('The request could not be completed.'));
        failed.push(row);
      }
    }
    if (this.destroy.destroyed) return;
    this.targets.set(failed);
    this.errors.set(errors);
    this.busy.set(false);
    this.busyChange.emit(false);
    if (failed.length) {
      this.notifications.error(
        $localize`:@@bulkDeleteToastError:Some selected records could not be deleted. See the dialog for details.`,
      );
    } else {
      this.notifications.success($localize`:@@bulkDeleteToastSuccess:Selected records deleted.`);
    }
    if (deleted.length) this.removed.emit(deleted);
  }
}
