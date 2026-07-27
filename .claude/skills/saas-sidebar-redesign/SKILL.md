---
name: saas-sidebar-redesign
description: Redesign the Vue 3 client's UI into a modern SaaS-style interface with a left vertical navigation sidebar (replacing the top nav bar), a consistent spacing scale, and a polished professional look. Use this skill when asked to redesign, restyle, or modernize the app's layout/navigation, convert the top nav to a sidebar, or generally "make the UI look more like a SaaS product."
---

# SaaS Sidebar Redesign

Converts the app shell from a top-nav layout into a modern SaaS-style shell: fixed
left sidebar for primary navigation, consistent spacing scale, and refined visual
polish — without regressing any existing functionality (filters, i18n, modals,
active-route highlighting).

**All `.vue` creation/editing in this task MUST be delegated to the `vue-expert`
subagent**, per the root `CLAUDE.md` mandatory rule. This skill defines *what* to
build; `vue-expert` implements it. Run `code-reviewer` after the implementation
lands, and verify in the browser with Playwright MCP against `http://localhost:3000`
before calling the task done.

## Current shell (baseline to replace)

`client/src/App.vue` currently renders:
- `.top-nav` — sticky header containing `.logo`, `.nav-tabs` (router-links to
  `/`, `/inventory`, `/orders`, `/spending`, `/demand`, `/reports`), `LanguageSwitcher`,
  `ProfileMenu`.
- `FilterBar` below the header.
- `.main-content` — max-width, centered, containing `<router-view />`.
- Global (unscoped) styles in `App.vue` shared by all views: `.page-header`,
  `.stats-grid`, `.stat-card`, `.card`, table styles, `.badge`, `.loading`, `.error`.

The redesign must preserve every one of these pieces functionally — nav labels via
`useI18n`'s `t()`, active-route detection via `$route.path`, `ProfileMenu` and
`LanguageSwitcher` placement, `FilterBar`, and both modals (`ProfileDetailsModal`,
`TasksModal`) — while changing the layout and visual treatment around them.

## Target shell

```
┌─────────────┬──────────────────────────────────────┐
│             │  (optional slim top bar: page title,  │
│   Sidebar   │   LanguageSwitcher, ProfileMenu)       │
│  (fixed,    ├──────────────────────────────────────┤
│  full       │  FilterBar                             │
│  height)    ├──────────────────────────────────────┤
│             │  router-view (page content, padded     │
│             │  consistently)                         │
└─────────────┴──────────────────────────────────────┘
```

1. **New component**: `client/src/components/AppSidebar.vue`
   - Brand/logo block at top (reuse `t('nav.companyName')` / `t('nav.subtitle')`).
   - Vertical nav list built from the same routes as today's `.nav-tabs`
     (`/`, `/inventory`, `/orders`, `/spending`, `/demand`, `/reports`), each a
     `router-link` with an icon + label, using `t()` for the same i18n keys.
   - Active state: left accent bar or filled background on the active
     `router-link` (vertical equivalent of the current `.active` bottom-border
     treatment) — keep the `{ active: $route.path === ... }` binding pattern already
     used in `App.vue`.
   - Icons: small inline SVGs (16–20px, `currentColor` stroke/fill), never emojis —
     the root `CLAUDE.md` design system explicitly forbids emojis in the UI.
   - Fixed width (e.g. `240px`–`260px`), full viewport height, independently
     scrollable nav list if it ever overflows.
   - Collapse behavior below a breakpoint (e.g. `1024px`): icon-only rail or
     off-canvas drawer with a toggle button — don't just let it overlap content.

2. **`App.vue` restructure**: change `.app` from a top-to-bottom flex column into a
   CSS grid/flex row: `AppSidebar` + a right-hand column containing an optional slim
   top bar (page title area + `LanguageSwitcher` + `ProfileMenu`), `FilterBar`, and
   `.main-content`. Remove `.top-nav`/`.nav-tabs`/`.nav-container` once their
   responsibilities move into `AppSidebar` and the new top bar.

3. **Spacing scale**: introduce CSS custom properties for spacing instead of ad hoc
   `rem` values scattered across `App.vue`'s global styles, e.g.:
   ```css
   :root {
     --space-1: 0.25rem;  /* 4px  */
     --space-2: 0.5rem;   /* 8px  */
     --space-3: 0.75rem;  /* 12px */
     --space-4: 1rem;     /* 16px */
     --space-6: 1.5rem;   /* 24px */
     --space-8: 2rem;     /* 32px */
     --space-12: 3rem;    /* 48px */
   }
   ```
   Apply these consistently to page padding, card padding (`.card`, `.stat-card`),
   grid/flex `gap`s, and the sidebar's internal spacing so the whole app reads as
   one system rather than per-component tuning.

4. **Visual polish**, staying within the existing design system
   (`Colors: Slate/gray (#0f172a, #64748b, #e2e8f0)`, status green/blue/yellow/red):
   - Consistent border radius scale (e.g. `8px` for cards/inputs, `10–12px` for
     larger surfaces, matching the sidebar nav-item radius to the rest).
   - Consistent hover/active transitions (reuse the existing `all 0.2s ease` pattern).
   - Subtle shadows already used on `.stat-card:hover`/`.top-nav` — carry that
     language into the sidebar and any new top bar rather than inventing a new one.
   - Keep typography scale as-is (`.page-header h2`, `.stat-value`, etc.) unless
     asked to change it — this task is layout + spacing + polish, not a full
     re-brand.

## Implementation steps

1. Read `client/src/App.vue`, `client/src/composables/useI18n.js`, and
   `client/src/locales/en.js`/`ja.js` to confirm the exact nav keys/routes to carry
   over.
2. Delegate to `vue-expert` to:
   - Create `client/src/components/AppSidebar.vue`.
   - Restructure `App.vue`'s template/styles per the target shell above.
   - Introduce the spacing custom properties and replace hard-coded spacing in the
     global styles that move/change.
   - Keep every existing view (`Dashboard`, `Inventory`, `Orders`, `Spending`,
     `Demand`, `Reports`) working unmodified unless their padding needs adjusting to
     fit the new shell.
3. Run `code-reviewer` on the changed files.
4. Start the app (`start` skill or manual `npm run dev` / `uv run python main.py`)
   and use Playwright MCP against `http://localhost:3000` to check:
   - Sidebar renders, all six routes navigate correctly, active item highlights.
   - `FilterBar`, `LanguageSwitcher`, `ProfileMenu`, and both modals still open/work.
   - No layout regressions on each view, and no new console errors.
   - Sidebar collapses/adapts sensibly at a mobile/narrow viewport width.
