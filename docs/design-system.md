# Classroom Studio design system

Classroom Studio uses a light theme for its local teacher workspace, with English and German interface catalogs. The theme starts in [`styles.css`](../apps/web/src/styles.css). Keep reusable presentation in `shared/` and feature data, labels, and actions in the feature that owns them.

## Foundation

| Role              | Convention                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Surfaces          | `--background` is the page canvas, `--panel` is for cards and controls, `--surface-muted` marks supporting areas, and `--surface-selected` highlights active or focused rows. Floating menus and drawers use `--panel` with `--floating-shadow`.                                                                                                                                                                                                  |
| Text              | `--ink` and `--muted` provide primary and supporting text. Use `--text-page` (32 px desktop), `--text-section` (20 px), `--text-body` (14 px), `--text-label` (13 px), and `--text-caption` (12 px). Use tabular digits for comparable numbers and dates. Use monospace for technical values when character alignment matters.                                                                                                                    |
| Spacing and shape | Use 4 px increments for new work. The root defines the common 4, 8, 12, 16, 24 and 32 px steps. Use `--radius-control` for controls and `--radius` for panels.                                                                                                                                                                                                                                                                                    |
| Borders and focus | `--border` divides surfaces and rows. `--control-border` identifies fields and search or filter controls. `--focus-ring` marks keyboard focus. Keep focus rings visible inside scroll regions.                                                                                                                                                                                                                                                    |
| Controls          | Use the existing `studioButton` directive or its `.btn` variants when the component already uses class-based markup. Use primary for the main action, secondary for adjacent actions, ghost for quiet actions, and destructive for deletion. Standard controls start at 40 px, compact buttons at 32 px, and phone buttons at 44 px. Disabled buttons dim and retain their labels. Connect field errors to the field and show a readable message. |
| Icons             | Use `studio-icon` and the size of its enclosing control. Icon-only buttons need an accessible name. Add an explanation when the icon and name alone leave the action unclear.                                                                                                                                                                                                                                                                     |

Keep text and status labels at 4.5:1 contrast for normal text. Check focus indicators and meaningful control boundaries at 3:1 against adjacent surfaces. Verify rendered colors, including tinted backgrounds. Respect reduced motion and test at browser zoom.

## Page layout and tables

Use the existing workspace shell and breadcrumbs. Put the title and its main action together in the page heading. Let the title and actions wrap at narrow widths. Place filters next to the results they affect. Keep class cards, the lesson timeline, generation audit, and workspace editor organized around their own tasks.

Use `.studio-table-panel`, `.studio-table-toolbar`, `.studio-table-scroll`, `.studio-table`, and `.studio-table-footer` for tabular lists. Give the scroll region a visible heading reference and keyboard focus. Use a native table with scoped column headers and a button or link on the identifying value. Existing row-click handlers provide pointer convenience. Keep their interactions independent of the native control.

Tables use 12 px headers and 14 px cells. Compact headers start at 32 px and standard rows at 44 px. Content and touch targets may increase actual row height. At narrow widths, keep all columns in a horizontally scrollable region. Open the type name to read full reusable guidance. Keep filters and pagination outside that region.

Documents uses server search and previous and next navigation. The count describes the returned page. A changed filter starts at page one. Document Types loads a complete list and refreshes it in place. Its toolbar offers the example and refresh, while the page heading holds the create action.

## Status and feedback

| Meaning                                 | Treatment                                                                                                                                  |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Planning, Draft, Ready                  | Use `studio-status-badge` with the planning, information, or success colors and the translated status label.                               |
| Success, warning, critical, information | Use the semantic foreground and surface pairs. Keep the text visible when icons and colors are unavailable.                                |
| Unknown                                 | Use neutral supporting text and name the information that is unknown.                                                                      |
| Stale                                   | Keep available results visible and identify them as the last loaded data. Use the stale treatment when a Document Types refresh fails.     |
| Unavailable                             | Show the error and keep a retry or refresh action available where supported. Reserve empty states for successful requests without results. |

The lesson timeline uses dates and labels for sequence. The application currently has no chart surfaces. When introducing one, label units and aggregation, keep series colors stable by identity, and show gaps for missing observations.

## Frontend checks

Test populated, empty, loading, and failed views as applicable. Include long titles and German copy at phone, intermediate and desktop widths. Verify keyboard activation, scroll containment, focus restoration, and visible focus within scroll regions. The browser checks in [`redesign.browser.mjs`](../tests/redesign.browser.mjs) cover table metrics, column access, and refresh state.
