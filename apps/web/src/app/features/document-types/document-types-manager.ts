import { HlmTableImports } from '../../shared/helm/spartan/table';
import { HlmButton } from '../../shared/helm/hlm-button';
import { HlmField, HlmInput, HlmNativeSelect, HlmTextarea } from '../../shared/helm/hlm-field';
import { ChangeDetectionStrategy, Component, inject, input, output, signal, type OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  documentTypeInputSchema,
  type DocumentType,
  type DocumentTypeInput,
} from '../../../../../../libs/contracts/src';
import { TeacherDialog } from '../../shared/teacher-dialog/teacher-dialog';
import { HlmSheet } from '../../shared/helm/hlm-sheet';
import { Icon } from '../../shared/icon/icon';
import { Notifications } from '../../core/notifications';
import { DocumentTypesStore } from './document-types.store';
import { NgTemplateOutlet } from '@angular/common';
import { ui } from '../../core/i18n/ui-messages';
import { designCopy } from '../../shared/studio-ui';

@Component({
  selector: 'studio-document-types-manager',
  imports: [
    HlmTableImports,
    HlmButton,
    HlmField,
    HlmInput,
    HlmNativeSelect,
    HlmTextarea,
    FormsModule,
    TeacherDialog,
    HlmSheet,
    Icon,
    NgTemplateOutlet,
  ],
  templateUrl: './document-types-manager.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DocumentTypesManager implements OnInit {
  readonly closed = output<void>();
  readonly embedded = input(false);
  protected readonly ui = ui;
  protected readonly confirmDelete = signal(false);
  protected closeSheet() {
    if (!this.busy()) {
      this.form.set(null);
      this.current = undefined;
      this.confirmDelete.set(false);
    }
  }
  protected readonly copy = designCopy;
  protected readonly types = inject(DocumentTypesStore);
  private readonly notifications = inject(Notifications);
  protected current?: DocumentType;
  protected readonly form = signal<DocumentTypeInput | null>(null);
  protected readonly busy = signal(false);
  protected readonly error = signal('');
  ngOnInit() {
    void this.types.load();
  }
  protected edit(type?: DocumentType) {
    this.confirmDelete.set(false);
    this.current = type;
    this.error.set('');
    this.form.set(
      type
        ? { title: type.title, guidance: type.guidance, audience: type.audience }
        : { title: '', guidance: '', audience: 'student' },
    );
  }
  protected example() {
    this.current = undefined;
    this.error.set('');
    this.form.set({
      title: 'Erwartungshorizont',
      audience: 'teacher',
      guidance:
        'Erstelle einen Erwartungshorizont mit Musterlösungen und transparenter Punkteverteilung für jede Teilaufgabe. Nutze die ausgewählten Aufgaben als Grundlage. Nenne wesentliche Bewertungskriterien und zulässige Lösungsalternativen. Fehlen wichtige Angaben, kennzeichne sie als Prüfhinweis.',
    });
  }
  protected async save() {
    if (this.busy()) return;
    const parsed = documentTypeInputSchema.safeParse(this.form());
    if (!parsed.success) {
      this.error.set($localize`:@@typeFieldsRequired:Enter a name and reusable guidance for this type.`);
      return;
    }
    this.busy.set(true);
    this.error.set('');
    try {
      await this.types.save(parsed.data, this.current);
      this.notifications.success($localize`:@@typeSaved:Document type saved.`);
      this.form.set(null);
      this.current = undefined;
    } catch (error) {
      this.error.set(
        error instanceof Error ? error.message : $localize`:@@typeSaveError:Could not save the document type.`,
      );
    } finally {
      this.busy.set(false);
    }
  }
  private closeAfterDelete() {
    this.form.set(null);
    this.current = undefined;
    this.confirmDelete.set(false);
  }
  protected async archive(type: DocumentType) {
    if (this.busy()) return;
    this.busy.set(true);
    this.error.set('');
    try {
      await this.types.save({ title: type.title, guidance: type.guidance, audience: type.audience }, type, true);
      this.notifications.success(this.copy.typeDeleted);
      this.closeAfterDelete();
    } catch (error) {
      this.error.set(
        error instanceof Error ? error.message : $localize`:@@typeSaveError:Could not save the document type.`,
      );
    } finally {
      this.busy.set(false);
    }
  }
}
