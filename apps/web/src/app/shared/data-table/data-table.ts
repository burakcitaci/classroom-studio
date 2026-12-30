import { NgTemplateOutlet } from '@angular/common';
import { CdkMenuModule } from '@angular/cdk/menu';
import { ChangeDetectionStrategy, Component, computed, input, linkedSignal, model, output, signal, type TemplateRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { interfaceLocale } from '../../core/i18n/locale';
import { HlmButton } from '../helm/hlm-button';
import { HlmCheckbox, HlmInput, HlmNativeSelect } from '../helm/hlm-field';
import { HlmTableImports } from '../helm/spartan/table';
import { Icon, type IconName } from '../icon/icon';

export interface TableRecord {
  id: string;
  title: string;
}

export type SortDirection = 'ascending' | 'descending';

export interface TableSort {
  column: string;
  direction: SortDirection;
}

export interface TableColumn<Row> {
  id: string;
  label: string;
  width?: string;
  cellClass?: string;
  optional?: boolean;
  alignEnd?: boolean;
  sortLabel?: string;
  sortDirection?: SortDirection;
  value?: (row: Row) => string | number;
}

export interface TablePageRequest {
  page: number;
  size: number;
  sort: TableSort;
}

export interface RemoteTablePage {
  page: number;
  hasMore: boolean;
  total?: number;
}

export interface TableMenuAction {
  label: string;
  icon?: IconName;
  disabled?: boolean;
  destructive?: boolean;
  run: () => void;
}

@Component({
  selector: 'studio-data-table',
  imports: [NgTemplateOutlet, CdkMenuModule, FormsModule, HlmButton, HlmCheckbox, HlmInput, HlmNativeSelect, HlmTableImports, Icon],
  templateUrl: './data-table.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataTable<Row extends TableRecord> {
  readonly items = input.required<readonly Row[]>();
  readonly allItems = input<readonly Row[]>();
  readonly columns = input.required<readonly TableColumn<Row>[]>();
  readonly heading = input.required<string>();
  readonly searchLabel = input.required<string>();
  readonly query = model('');
  readonly defaultSort = input<TableSort>({ column: 'title', direction: 'ascending' });
  readonly remote = input<RemoteTablePage>();
  readonly pagingDisabled = input(false);
  readonly rowIcon = input<IconName>('docs');
  readonly rowDialog = input(false);
  readonly rowSubtitle = input<(row: Row) => string>();
  readonly rowActionsLabel = input.required<string>();
  readonly bulkActionsLabel = input('');
  readonly pagesLabel = input.required<string>();
  readonly cells = input.required<TemplateRef<{ $implicit: Row; column: string }>>();
  readonly rowActions = input.required<(row: Row) => readonly TableMenuAction[]>();
  readonly showRowActions = input(true);
  readonly bulkActions = input<TemplateRef<{ $implicit: readonly Row[] }>>();
  readonly filters = input<TemplateRef<unknown>>();
  readonly viewActions = input<readonly TableMenuAction[]>([]);
  readonly status = input<TemplateRef<unknown>>();
  readonly empty = input<TemplateRef<unknown>>();
  readonly rowOpen = output<Row>();
  readonly pageRequest = output<TablePageRequest>();

  private readonly selection = signal<ReadonlyMap<string, Row>>(new Map());
  protected readonly selectedOnly = signal(false);
  protected readonly hiddenColumns = signal<ReadonlySet<string>>(new Set());
  protected readonly pageSize = signal(10);
  private readonly localPage = signal(1);
  private readonly sort = linkedSignal(() => this.defaultSort());
  private readonly collator = new Intl.Collator(interfaceLocale, { numeric: true, sensitivity: 'base' });

  protected readonly visibleColumns = computed(() => this.columns().filter(({ id }) => !this.hiddenColumns().has(id)));
  protected readonly sortColumns = computed(() => this.columns().filter(({ value }) => value));
  protected readonly selectedRows = computed(() => {
    const selection = this.selection();
    if (!selection.size) return [];
    const allItems = this.allItems();
    const currentRows = new Map((allItems ?? this.items()).map((row) => [row.id, row]));
    const rows: Row[] = [];
    for (const [id, snapshot] of selection) {
      const current = currentRows.get(id);
      if (current) rows.push(current);
      else if (!allItems) rows.push(snapshot);
    }
    return rows;
  });
  protected readonly outsideFilterCount = computed(() => {
    if (!this.allItems() || !this.selectedRows().length) return 0;
    const matches = new Set(this.items().map(row => row.id));
    return this.selectedRows().filter(row => !matches.has(row.id)).length;
  });
  protected readonly selectionIds = computed(() => new Set(this.selectedRows().map(({ id }) => id)));
  protected readonly remoteActive = computed(() => this.selectedOnly() ? undefined : this.remote());
  private readonly localRows = computed(() => {
    if (this.remoteActive()) return this.items();
    const rows = this.selectedOnly()
      ? (this.remote() ? this.selectedRows() : this.items().filter(({ id }) => this.selectionIds().has(id)))
      : this.items();
    const { column, direction } = this.sort();
    const value = this.columns().find(({ id }) => column === id)?.value;
    if (!value) return rows;
    return [...rows].sort((a, b) => {
      const first = value(a);
      const second = value(b);
      const order = typeof first === 'number' && typeof second === 'number'
        ? first - second
        : this.collator.compare(String(first), String(second));
      return (direction === 'ascending' ? order : -order) || this.collator.compare(a.title, b.title) || a.id.localeCompare(b.id);
    });
  });
  protected readonly lastPage = computed(() => {
    const remote = this.remoteActive();
    const total = remote ? remote.total : this.localRows().length;
    return total === undefined ? undefined : Math.max(1, Math.ceil(total / this.pageSize()));
  });
  protected readonly page = computed(() => this.remoteActive()?.page ?? Math.min(this.localPage(), this.lastPage() ?? 1));
  protected readonly hasNext = computed(() => this.remoteActive()?.hasMore ?? this.page() < (this.lastPage() ?? 1));
  protected readonly rows = computed(() => {
    if (this.remoteActive()) return this.items();
    const start = (this.page() - 1) * this.pageSize();
    return this.localRows().slice(start, start + this.pageSize());
  });
  protected readonly pageSelectionCount = computed(() => this.rows().filter(({ id }) => this.selectionIds().has(id)).length);
  protected readonly total = computed(() =>
    this.allItems()?.length ?? (this.remote() ? this.remote()?.total : this.items().length),
  );
  protected readonly showFooter = computed(() => !!(this.rows().length || this.total() || this.selectedRows().length));

  resetPage() {
    this.localPage.set(1);
  }

  clearSelectionFilter() {
    if (this.selectedOnly()) this.toggleSelectedOnly();
    else this.resetPage();
  }

  clearSelection() {
    this.selection.set(new Map());
    if (this.selectedOnly()) this.toggleSelectedOnly();
  }

  deselect(id: string) {
    this.selection.update((current) => {
      const next = new Map(current);
      next.delete(id);
      return next;
    });
    if (!this.selectedRows().length && this.selectedOnly()) this.toggleSelectedOnly();
  }

  protected select(rows: readonly Row[], checked: boolean) {
    this.selection.update((current) => {
      const next = new Map(current);
      for (const row of rows) {
        if (checked) next.set(row.id, row);
        else next.delete(row.id);
      }
      return next;
    });
  }

  protected changeQuery(value: string) {
    this.query.set(value);
    this.resetPage();
  }

  protected goToPage(page: number) {
    if (this.remoteActive()) this.pageRequest.emit({ page, size: this.pageSize(), sort: this.sort() });
    else this.localPage.set(page);
  }

  protected changePageSize(size: number) {
    this.pageSize.set(size);
    this.goToPage(1);
  }

  protected setSort(column: TableColumn<Row>, direction?: SortDirection) {
    const current = this.sort();
    const next = current.column === column.id && current.direction === 'ascending' ? 'descending' : 'ascending';
    this.sort.set({ column: column.id, direction: direction ?? next });
    this.goToPage(1);
  }

  protected sortDirection(column: string) {
    const sort = this.sort();
    return sort.column === column ? sort.direction : null;
  }

  protected sortIcon(column: string) {
    const direction = this.sortDirection(column);
    return direction === 'ascending' ? 'up' : direction === 'descending' ? 'down' : 'sort';
  }

  protected toggleColumn(id: string) {
    this.hiddenColumns.update((hidden) => {
      const next = new Set(hidden);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  protected toggleSelectedOnly() {
    this.selectedOnly.update((value) => !value);
    this.goToPage(1);
  }
}
