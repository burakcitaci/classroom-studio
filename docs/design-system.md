# Classroom Studio design system

Classroom Studio uses a neutral navigation rail, a near-white canvas, and white work surfaces. The interface supports English and German. [`styles.css`](../apps/web/src/styles.css) loads the frontend stylesheets. [`theme.css`](../apps/web/src/styles/theme.css) exposes semantic tokens to Tailwind, and [`helm.css`](../apps/web/src/styles/helm.css) styles the shared primitives. Use Tailwind utilities for simple layout and keep custom rules in the stylesheet for the surface they serve. Keep feature data, labels, and actions in the feature that owns them.

## Shared Angular components

Classroom Studio follows Spartan’s Helm approach. The repository owns the Angular styling layer in [`shared/helm`](../apps/web/src/app/shared/helm), and Spartan Brain supplies behavior for buttons and form controls. The shared teacher dialog and toaster also use Brain. Adapt new Helm components to the existing theme and verify their rendered states before using them in feature templates. [Spartan documentation](https://spartan.ng/documentation/introduction)

Put reusable presentation components in `shared/helm` and compose them in feature templates. Feature callers provide titles, content, and actions, and choose native elements that match the content’s semantics.

| Control | Usage                                                                                                                                                                                                                                                                    |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Button  | Use `hlmBtn` on native buttons. Choose `default` for the main action, `outline` for supporting actions, `ghost` for quiet actions, and `destructive` for deletion. Use `size="sm"` for compact controls and `size="icon"` with an accessible name for icon-only buttons. |
| Field   | Use `hlmField` around a label and its control. Use `hlmInput` on inputs, `hlmTextarea` on multiline controls, and `hlmNativeSelect` on native selects with Angular Forms bindings. Connect errors to the field and show a readable message.                              |
| Badge   | Use `hlmBadge` for neutral, success, warning, destructive, and information variants. Use `studio-status-badge` to translate document workflow states and pick their variants.                                                                                            |
| Table   | Import Spartan’s `HlmTableImports`. Use the Table directives for the scroll region, table, header, body, rows, and cells. Keep filtering, pagination, and row actions in the feature.                                                                                    |
| Sheet   | Use `hlm-sheet` for right-side detail, preview, or edit panels. Provide a title, project the feature content, and handle `closed` in the feature. Use `busy` when closing would interrupt a submission. |
| Card    | Add `hlmCard` to a native section, aside, or div that needs the shared panel surface. Put headings and actions in the feature template. |
| Checkbox and radio | Use `hlmCheckbox` on native checkbox inputs and `hlmRadio` on native radio inputs. Keep their labels, group names, and form bindings. |
| Inline action | Use `hlmBtn variant="link"` for quiet inline actions. Use a native link for navigation to a URL. |

## Foundation

| Role              | Convention                                                                                                                                                                                                                                                                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Surfaces          | `--background` is the page canvas, `--card` is for cards and controls, `--muted` marks supporting areas, and `--surface-selected` highlights active or focused rows. Floating menus and drawers use `--popover` with `--floating-shadow`. The workspace rail and its mobile drawer share the sidebar tokens.                                     |
| Text              | `--foreground` and `--muted-foreground` provide primary and supporting text. Use `--text-page` (24 px desktop), `--text-section` (18 px), `--text-body` (14 px), `--text-label` (13 px), and `--text-caption` (12 px). Use tabular digits for comparable numbers and dates. Use monospace for technical values when character alignment matters. |
| Spacing and shape | Use 4 px increments for new work. The root defines the common 4, 8, 12, 16, 24 and 32 px steps. Use `--radius-control` for controls and `--radius` for panels.                                                                                                                                                                                   |
| Borders and focus | `--border` divides surfaces and rows. `--input` identifies fields and search or filter controls. `--ring` marks keyboard focus. Keep focus rings visible inside scroll regions.                                                                                                                                                                  |
| Controls          | Standard controls start at 36 px, compact buttons at 32 px, and phone buttons at 44 px. Disabled buttons dim and retain their labels.                                                                                                                                                                                                            |
| Icons             | Use `studio-icon` and the size of its enclosing control. Icon-only buttons need an accessible name. Add an explanation when the icon and name alone leave the action unclear.                                                                                                                                                                    |

Keep text and status labels at 4.5:1 contrast for normal text. Check focus indicators and meaningful control boundaries at 3:1 against adjacent surfaces. Verify rendered colors, including tinted backgrounds. Respect reduced motion and test at browser zoom.

## Page layout and tables

Use the shared shell and breadcrumbs. Below 1024 px, open the navigation in the existing dialog. Put the title and its main action together in the page heading. Let the title and actions wrap at narrow widths. Place filters next to the results they affect. Keep class cards, the lesson timeline, generation audit, and workspace editor organized around their own tasks.

Compose the upstream Spartan directives with `.studio-table-viewport`, `.studio-table-toolbar`, and `.studio-table-footer` for tabular lists. Place search, filters, and toolbar actions above the bordered table. Put the row count and pagination below it. Give the scroll region a heading reference and keyboard focus. Use scoped column headers and a button or link on the identifying value. Use `.studio-table-record` for names and `text-end` to align dates or numeric values at the end of their column. Existing row-click handlers provide pointer convenience. Keep their interactions independent of the native control.

The [vendored Table directories](../apps/web/src/app/shared/helm/spartan) use Spartan v1.9.0, matching Brain. The copied [Nova rules](../apps/web/src/styles/spartan-table.css) own table typography, cell spacing, and row dividers. Upgrade the directives, helper, and Nova rules together when upgrading Spartan. Table toolbar controls start at 32 px on desktop. [Spartan Table](https://spartan.ng/components/table) At narrow widths, keep all columns in a horizontally scrollable region. Open the type name to read full reusable guidance. Keep filters and pagination outside that region.

Use `studio-data-table` for Classes, Documents, Document types, Assessments, and Submissions. The component owns the toolbar, sortable headings, column visibility, selection, pagination, row menus, and the bottom action bar. Each feature supplies its filter controls, column values, and action templates. Use local paging for complete lists and pass a remote page plus a page request handler for server-backed lists. Keep persistence and export format decisions in the owning feature.

Classes and Document Types apply filters locally. Documents applies search, filters, sorting, and pagination on the server. All three lists export the selection as JSON. Classes can archive or reopen a selection, and Document Types can remove a selection from the document type picker.

## Status and feedback

| Meaning                                 | Treatment                                                                                                                                  |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Planning, Draft, Ready                  | Use `studio-status-badge` with the planning, information, or success colors and the translated status label.                               |
| Success, warning, critical, information | Use the semantic foreground and surface pairs. Keep the text visible when icons and colors are unavailable.                                |
| Unknown                                 | Use neutral supporting text and name the information that is unknown.                                                                      |
| Stale                                   | Keep available results visible and identify them as the last loaded data. Use the stale treatment when a Document Types refresh fails.     |
| Unavailable                             | Show the error and keep a retry or refresh action available where supported. Reserve empty states for successful requests without results. |

The lesson timeline uses dates and labels for sequence. Keep the paper score distribution tied to the selected approved version and include finalized scores only. When introducing one, label units and aggregation, keep series colors stable by identity, and show gaps for missing observations.

## Frontend checks

Test populated, empty, loading, and failed views as applicable. Include long titles and German copy at phone, intermediate and desktop widths. Verify keyboard activation, scroll containment, focus restoration, and visible focus within scroll regions. The browser checks in [`redesign.browser.mjs`](../tests/redesign.browser.mjs) cover upstream Table directives, column access, and refresh state.
