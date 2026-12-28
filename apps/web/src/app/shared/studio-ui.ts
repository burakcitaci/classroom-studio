import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ui } from '../core/i18n/ui-messages';
import { interfaceLocale } from '../core/i18n/locale';
import { Icon, type IconName } from './icon/icon';
import { HlmBadge } from './helm/hlm-badge';
import { HlmCard } from './helm/hlm-card';

// Presentation-only copy; the existing translation catalogs remain untouched.
export const designCopy =
  interfaceLocale === 'de'
    ? {
        plan: 'Plan',
        sources: 'Quellen',
        draft: 'Entwurf',
        ready: 'Bereit',
        menu: 'Menü öffnen',
        why: 'Warum diese Fragen?',
        compare: 'Mit aktuellem Entwurf vergleichen',
        savePlan: 'Speichere deinen Plan, um einen Entwurf zu erstellen.',
        language: 'Beim Wechsel wird die Seite neu geladen. Dein Dokument wird zuerst gespeichert.',
        summary: 'Überblick',
        next: 'Nächste Stunde',
        noLesson: 'Noch keine Stunde geplant',
        drag: 'Frage ziehen',
        createClass: 'Erstelle deine erste Klasse',
        status: 'Nach Status filtern',
        noRuns: 'Noch keine Erstellung',
        noVersions: 'Noch keine gespeicherten Versionen',
        progress: 'Dokumentfortschritt',
        renameVersion: 'Version benennen',
        versionName: 'Versionsname',
        saveName: 'Namen speichern',
        nameSaved: 'Versionsname gespeichert.',
        nameHelp:
          'Ein leerer Name setzt die Standardbezeichnung wieder ein. Der gespeicherte Inhalt bleibt unverändert.',
        saveType: 'Typ speichern',
        createType: 'Typ erstellen',
        manageTypes: 'Dokumenttypen verwalten',
        typesHelp: 'Verwalte deine Vorlagen. Wähle sie später beim Erstellen eines Dokuments aus.',
        noTypes: 'Noch keine Dokumenttypen. Erstelle zuerst einen Typ für deine Dokumente.',
        deleteType: 'Typ löschen',
        typeDeleted: 'Dokumenttyp gelöscht.',
        deleteTypeHelp:
          'Diesen Typ aus der Auswahl entfernen? Bestehende Dokumente behalten ihre gespeicherten Vorgaben.',
      }
    : {
        plan: 'Plan',
        sources: 'Sources',
        draft: 'Draft',
        ready: 'Ready',
        menu: 'Open menu',
        why: 'Why these questions?',
        compare: 'Compare with current',
        savePlan: 'Save your plan to generate.',
        language: 'Switching reloads the page. Your document is saved first.',
        summary: 'Overview',
        next: 'Next lesson',
        noLesson: 'No lesson scheduled yet',
        drag: 'Drag question',
        createClass: 'Create your first class',
        status: 'Filter by status',
        noRuns: 'No generation attempts yet',
        noVersions: 'No saved versions yet',
        progress: 'Document progress',
        renameVersion: 'Rename version',
        versionName: 'Version name',
        saveName: 'Save name',
        nameSaved: 'Version name saved.',
        nameHelp: 'Leave the name blank to restore the default label. Saved content stays unchanged.',
        saveType: 'Save type',
        createType: 'Create type',
        manageTypes: 'Manage document types',
        typesHelp: 'Manage your reusable templates. Select them later when creating a document.',
        noTypes: 'No document types yet. Create a type first to use it for your documents.',
        deleteType: 'Delete type',
        typeDeleted: 'Document type deleted.',
        deleteTypeHelp: 'Remove this type from the selection? Existing documents keep their saved guidance.',
      };

@Component({
  selector: 'studio-status-badge',
  imports: [HlmBadge],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span
    hlmBadge
    class="status-badge"
    [variant]="status() === 'Planning' ? 'warning' : status() === 'Draft' ? 'info' : 'success'"
    ><span class="status-dot" aria-hidden="true"></span>{{ ui(status()) }}</span
  >`,
})
export class StatusBadge {
  readonly status = input.required<'Planning' | 'Draft' | 'Ready'>();
  protected readonly ui = ui;
}

@Component({
  selector: 'studio-save-indicator',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span class="save-state" [class.unsaved]="dirty()" [class.failed]="failed() && !saving()" [class.saving]="saving()" role="status">
    @if (failed() && !saving()) {
      <studio-icon name="warning" /><span i18n="@@workspaceSaveFailed">Save failed</span>
    } @else if (saving()) {
      <span class="spinner"></span>{{ ui('Saving changes…') }}
    } @else {
      <studio-icon [name]="dirty() ? 'clock' : 'check'" />
      {{ ui(dirty() ? 'Unsaved changes' : 'Saved locally') }}
    }
  </span>`,
})
export class SaveIndicator {
  readonly failed = input(false);
  readonly dirty = input(false);
  readonly saving = input(false);
  protected readonly ui = ui;
}

@Component({
  selector: 'studio-page-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<header class="page-heading"
    ><div
      ><h1>{{ title() }}</h1>
      @if (description()) {
        <p>{{ description() }}</p>
      }</div
    ><div class="button-row"><ng-content /></div
  ></header>`,
})
export class PageHeader {
  readonly title = input.required<string>();
  readonly description = input('');
}

@Component({
  selector: 'studio-empty-state',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div class="empty-state"
    ><span class="empty-icon"><studio-icon [name]="icon()" /></span><h2>{{ title() }}</h2
    ><p>{{ description() }}</p
    ><div class="button-row"><ng-content /></div
  ></div>`,
})
export class EmptyState {
  readonly title = input.required<string>();
  readonly description = input('');
  readonly icon = input<IconName>('docs');
}

@Component({
  selector: 'studio-skeleton',
  imports: [HlmCard],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div hlmCard class="skeleton-panel" role="status" [attr.aria-label]="label()"
    ><span class="sr-only">{{ label() }}</span
    ><div class="skeleton skeleton-title"></div>
    @for (row of rows; track row) {
      <div class="skeleton-row"
        ><span class="skeleton skeleton-icon"></span><span class="skeleton skeleton-line"></span
        ><span class="skeleton skeleton-short"></span
      ></div>
    }
  </div>`,
})
export class Skeleton {
  readonly label = input(ui('Opening your workspace…'));
  protected readonly rows = [1, 2, 3, 4];
}
