# CSS Layout Challenge — Nerdery

A file-storage dashboard UI (sidebar navigation, recently used files, a file table, and a storage-usage panel) built from a Figma design in React, using plain CSS — no CSS frameworks.

## Live demo

_Add your Vercel URL here after deploying._

## Design source

Figma: [Nerdery Layout Challenge](https://www.figma.com/design/ZfRzpcIc8DOCBbxZzSNKNS/Nerdery-Layout-Challenge)

## Tech stack

- React 19 + Vite
- Plain CSS with a BEM naming convention (`block__element--modifier`) and CSS custom properties for design tokens
- [react-icons](https://react-icons.github.io/react-icons/) for icons

## Design tokens

Colors and spacing are defined once as CSS custom properties in `:root` and consumed everywhere via `var(...)`, rather than hard-coded per component:

- **UI tokens** — `--color-bg`, `--color-surface`, `--color-text`, `--color-muted`, `--color-accent`, `--color-border`: the semantic roles for page background, card/panel surfaces, primary vs. secondary text, and dividing lines.
- **Spacing scale** — `--space-sm`, `--space-md`, `--space-lg` and `--radius`: a small set of reusable values instead of one-off pixel numbers, so padding/gaps/rounding stay consistent across sections.
- **Categorical palette** — `--category-orange`, `--category-blue`, `--category-green`, `--category-gray`, etc.: a *separate* set of tokens from the UI colors above, used only to visually distinguish categories from each other (file-type icons, the storage breakdown list, and the storage donut chart). The same category uses the same color everywhere it appears, so the donut chart segments visually match the legend rows below them.

## Layout decisions: Flexbox vs. Grid

Every section's layout was chosen deliberately, based on one question: does this need to align items along **two axes at once** (rows *and* columns), or just **one direction** (a row or a column that may wrap)?

| Section | Tool | Why |
|---|---|---|
| Page skeleton (sidebar / main / storage panel) | **Flexbox** row | Three columns side by side — a single direction, no need for the three regions to align with each other. Also makes it straightforward to collapse into a mobile layout. |
| Sidebar (nav list + "Create New" button) | **Flexbox** column | A vertical stack. The "Create New" button is pinned to the bottom via `margin-top: auto` on the first element of the trailing group, which consumes all leftover vertical space above it. |
| Recently Used / Share with Me cards | **Grid** | Several equal-width, repeating tiles that need to wrap into even columns — `grid-template-columns: repeat(3, 1fr)`. |
| Recent Files table | **Grid** | Needs Name/Members/Last Modified columns to line up vertically across every row, header included — a genuine two-axis alignment requirement. Every row (header and data) shares one class (`recent-files__row`) with an identical `grid-template-columns`, defined once, so the alignment can't drift even though each row is its own independent grid container. Column sizes use fixed/`fr` values rather than `auto`, since `auto` sizes to each row's own content and would misalign rows with different text lengths. |
| Storage breakdown rows | **Flexbox** with `justify-content: space-between` | Each row just needs its own left/right split — no need for columns to align down the page like a spreadsheet, unlike Recent Files. |
| Storage donut chart | **CSS `conic-gradient`** + Flexbox centering | The ring is a circle with a `conic-gradient` background sliced into percentage-based color segments; a smaller white circle centered on top (via Flexbox `align-items` + `justify-content`, both axes) creates the hollow "donut" look and centers the "85% Used" text. |
| Responsive behavior | Media query at 640px + React state | Sidebar and right panel hide below 640px; a hamburger button (`useState` + `onClick`) toggles the sidebar as a sliding overlay. |

## Process notes

The BEM naming was refined several times during development — e.g. splitting `recently-used` and `recent-files` into separate blocks once it was clear they were structurally different sections, and renaming generic names (`card`, `column`) to specific, role-accurate ones (`row`, `icon`, `title`, `button`) once it was clear the original name didn't describe what the element actually was.

## Getting started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```
