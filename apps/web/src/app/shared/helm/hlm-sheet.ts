import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { TeacherDialog } from '../teacher-dialog/teacher-dialog';

@Component({
  selector: 'hlm-sheet',
  imports: [TeacherDialog],
  template: `
    <studio-teacher-dialog
      placement="drawer"
      [title]="title()"
      [description]="description()"
      [busy]="busy()"
      (closed)="closed.emit()">
      <ng-content select="[dialog-description-action]" ngProjectAs="[dialog-description-action]" />
      <ng-content />
    </studio-teacher-dialog>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HlmSheet {
  readonly title = input.required<string>();
  readonly description = input('');
  readonly busy = input(false);
  readonly closed = output<void>();
}
