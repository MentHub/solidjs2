# Development Guidelines

Rules for humans and AI agents working in this repository. Read the section that
matches the files you are about to touch **before** editing them.

If existing code contradicts a rule here, the rule wins for new code. When you
edit a legacy block, migrate that block (see [Migration](#8-migrating-existing-files)).
Do not do drive-by refactors of files you were not asked to change.

**Contents**

1. [Project structure](#1-project-structure)
2. [Import rules](#2-import-rules)
3. [Data flow](#3-data-flow)
4. [Views and SolidJS](#4-views-and-solidjs)
5. [Styling](#5-styling)
6. [Routing, naming, i18n, commands](#6-routing-naming-i18n-commands)
7. [Review checklist](#7-review-checklist)
8. [Migrating existing files](#8-migrating-existing-files)
9. [Optional enforcement](#9-optional-enforcement)
10. [Notes for AI agents](#10-notes-for-ai-agents)

---

## 1. Project structure

### 1.1 Top-level layout

```
@schema/              backend-generated types + zod schemas (read-only)
src/
  @config/            generic setup, not project specific
  @app/               project-wide shared code (global stores, utils, shared UI)
  ~app/               domain: app / marketing pages (home, signup, legal)
  ~account/           domain: account pages (settings)
  ~activity/          domain: activity pages (search, detail, saved)
  App.tsx             root router, lazy-loads each domain's *Routes.tsx
  index.tsx           entry point
  index.scss          the only global stylesheet
```

Path aliases (`tsconfig.json`): `@schema/*`, `@config/*`, `@app/*`, `~app/*`,
`~account/*`, `~activity/*`. Always import across folders through an alias;
`./` is fine for siblings in the same folder, `../` is not.

### 1.2 `@schema/` — generated, never edit

- Request/response types (`T<Domain><Group><Action>`, e.g.
  `TActivityActivityGetActivity`) and zod schemas (`Z…`).
- Global API types: `TApiResponse`, `TApiResponseError` (`@schema/ApiResponse.d.ts`).
- Refresh with `bun run getschema --<backend-branch>`. Hand edits are lost.

### 1.3 `@config/` — generic setup

Code that could move to another project unchanged.

| Folder | Purpose |
| --- | --- |
| `@config/solidjs` | Re-exports of `solid-js`, `solid-js/web`, `@solidjs/router`, `css`; `RouteWithLogin`, `useNavigateWithQuery`, `setSignalPath` |
| `@config/solidStore` | `createStore`, `produce`, `unwrap`, `setStorePath`, `validateRequestOrSetStoreError`, `uuid` |
| `@config/axios` | `publicApi`, `authdApi`, `handleApi`, `routeDef` |
| `@config/i18n` | `t()` |
| `@config/intl` | Date/time formatting (cached presets), timezone names, country/language display names, country/language data. Locale comes from `initIntl()` (wired in `AppStore`); import only from `@config/intl` |
| `@config/style` | `screen` breakpoints, `fontScale` |
| `@config/typography` | font registry, `useFont`, `loadFont` |

### 1.4 `@app/` — project-wide shared code

| Folder | Purpose |
| --- | --- |
| `@app/const` | App constants (`APP_PATH`) |
| `@app/data/api` | Cross-domain API calls (session, auth) |
| `@app/data/store` | Global stores: `AppStore`, `AuthStore`, `LocationStore` |
| `@app/utils` | Helpers and global handlers (errors, messages, login, storage, websocket) |
| `@app/view/theme` | Shared UI primitives (`Card`, `Loading`, `DrawerModal`, `Avatar`, …) |
| `@app/view/form` | Shared inputs (`Input`, `InputDate`, `SelectCountry`, …) |
| `@app/view/nav` | Topbar, side panel, tabbars |
| `@app/view/blocks` | App shell containers (`ContainerApp`, `ContainerWidth`) |
| `@app/view/errorScreens` | Full-screen error states |
| `@app/locale`, `@app/font` | Locale list, font definitions |
| `@app/types.d.ts` | Global types (`TStoreResponse`) |

Anything used by two or more domains belongs here.

### 1.5 Domain folder layout (`~<domain>/`)

```
~activity/
  ActivitiesRoutes.tsx      domain router (export default, lazy-loaded)
  data/
    api/
      get.ts                API functions grouped by HTTP verb
      post.ts
      put.ts / patch.ts / delete.ts
    store/
      Activity.store.ts     domain store
      ActivitiesState.ts    persisted state schema + read/write
  pages/
    Activities.page.tsx     route pages — own fetching + store access
    ActivityDetail.page.tsx
  modal/                    popup forms (optional)
  view/
    blocks/<feature>/       page-specific components, optionally grouped by page/feature
    ui/                     domain-wide elements reused across the domain's pages
    formFields/             domain-specific inputs
```

**Where a view component goes** — decide by who uses it:

| Used by | Location | Example |
| --- | --- | --- |
| One page (or one feature) | `~<domain>/view/blocks/` — group in `blocks/<page>/` once a page has several | `~activity/view/blocks/activitydetail/ActivityDetailDates.tsx` |
| General elements of the domain, not tied to one page | `~<domain>/view/ui/` | `~account/view/ui/Box/BoxCard.tsx` |
| More than one domain | `@app/view/*` (see 1.4) | `@app/view/theme/Card.tsx` |

If unsure, start in `blocks/` and move the component up when a second page or
domain needs it.

| Location | May use `handleApi` | May use domain store | Receives data via |
| --- | --- | --- | --- |
| `<Domain>Routes.tsx` | ✅ | ✅ | router |
| `pages/` | ✅ | ✅ | router params, store |
| `modal/` | ✅ | ✅ | props + store |
| `view/**` | ❌ | ❌ | props only |

---

## 2. Import rules

```
~<domain>  ──►  @app  ──►  @config  ──►  npm packages
    │             │           │
    └─────────────┴───────────┴──►  @schema
```

1. A domain **must not** import from another domain
   (`~app` ✗→ `~account`). Move shared code to `@app/`.
2. `@app/` and `@config/` **must not** import from any domain.
3. `@config/` stays project-agnostic. Existing exception: `handleApi` reads
   `AppStore` and `socket` from `@app`. Don't add more.
4. No direct imports of `solid-js`, `solid-js/store`, `@solidjs/router`,
   `solid-styled-components` or `axios` outside `@config/`. If a primitive is
   missing (`createUniqueId`, `children`), add it to
   `src/@config/solidjs/index.ts` and import from there.
5. Named exports everywhere. `export default` only for `App.tsx` and
   lazy-loaded `*Routes.tsx`.

Current violations to fix when touched:

- `src/@app/view/theme/LoginSignupButton.tsx:5` imports `Button` from
  `~activity` → move `Button` to `@app/view/theme`.
- `src/@app/view/nav/Topbar.tsx:5` imports a logo from `~app/view/media` →
  move it to `@app/view/assets`.
- Direct `solid-js` imports: `@app/view/theme/ErrorScreenBlock.tsx`,
  `@app/view/vsort/VSort.tsx`, `~app/view/ui/BrushStroke.tsx`,
  `~app/view/ui/CategoryLabelBg.tsx`, `~app/view/ui/CategoryRing.tsx`.
- Default exports in `~activity/view/formFields/*` and
  `ActivityDetailTable.tsx` (they also have named exports; drop the default).

---

## 3. Data flow

```
@schema type ─► data/api fn ─► handleApi() in page ─► store slot ─► props ─► view
```

### 3.1 API functions — `data/api/<verb>.ts`

Thin typed wrappers that return a `routeDef`: no state, no side effects, no
error handling. Calling the function does **not** send the request;
`handleApi` does.

```ts
import { publicApi, routeDef } from '@config/axios';
import { TActivityActivityGetActivity } from '@schema/activity';

export const getActivity = (request: TActivityActivityGetActivity['req']) =>
  routeDef<TActivityActivityGetActivity>({
    api: () => publicApi.get(`/activity/activity/${request.params.activityId}`),
  });

// with a websocket transport as well
export const getRealtime = () =>
  routeDef<TAppRealtimeRealtime>({
    api: () => authdApi.get(`/app/realtime`),
    ws: { method: 'get', route: '/app/realtime' },
  });
```

- One file per HTTP verb; name functions verb + noun (`getActivity`,
  `saveActivity`, `unSaveActivity`).
- Take the schema's `['req']` type as the only argument.
- Type the route with `routeDef<TSchemaType>`, not with generics on the axios call.

Reference: `src/~activity/data/api/get.ts`, `src/~app/data/api/get.ts`.

### 3.2 Stores — `data/store/<Name>.store.ts`

```ts
type ActivityStore = {
  state: TActivityState;                                        // persisted UI state
  suggestions: TStoreResponse<TActivitySearchActivitySuggestions>; // fetched data
  activity: Record<string, TStoreResponse<TActivityActivityGetActivity>>; // keyed by id
  form: { search: TStoreResponse<TActivitySearchActivitySearch> };       // user forms
  not_form: { save: Record<string, TStoreResponse<TActivityActivitySaveActivity>> }; // actions
};

export const ActivityStore = createRoot(() => {
  const [store, setStore] = createStore<ActivityStore>({ /* … */ });
  createEffect(() => storeActivityState(store.state));
  return { activityStore: store, setActivityStore: setStore };
});
```

- Every API result sits in a `TStoreResponse<T>` slot (`isReady`,
  `isResponseError`, `isRequestError`, `request`, `data`, `error`, `message`).
- Group slots by `state`, plain data keys, `form`, `not_form`.
- Return `{ <name>Store, set<Name>Store }`; consumers destructure the store
  module, never the store itself.
- Persisted state: zod schema + `validateJsonSchema` + `preferences`
  (`ActivitiesState.ts`).

Reference: `src/~activity/data/store/Activity.store.ts`.

### 3.3 Fetching — `handleApi`

```ts
handleApi({
  route: getActivity({ params: { activityId: params.id } }),
  setResponse: (responseBody) => {
    setActivityStore('activity', params.id, responseBody);
  },
});
```

- Call only from pages, modals and `*Routes.tsx`.
- `route` is required: pass the `routeDef` returned by the API function.
  A `ws` route without `_id` is one-way: it is sent fire-and-forget and
  `setResponse` is never called.
- `handleApi` shows error/success alerts itself; pass `hideErrorAlert: true`
  for silent background calls.
- Render the slot with `<Loading parameter={store.slot} isEmpty={…} emptyLabel={t('…')} />`.
- Side effects on success go inside `setResponse` behind `if (responseBody.data)`.

### 3.4 Forms

Keep form logic in the page/modal as one `<name>Form` object:

```ts
const searchForm = {
  reset: () => setActivityStore('form', 'search', {
    isRequestError: false, isReady: true, request: { body: { … } },
  }),
  validate: () => validateRequestOrSetStoreError(
    setActivityStore, ['form', 'search'],
    activityStore.form.search.request, ZActivitySearchActivitySearch.req
  ),
  submit: () => {
    const request = searchForm.validate();
    if (!request) return;
    handleApi({
      route: activitySearch(request),
      setResponse: (r) => setActivityStore('form', 'search', r),
    });
  },
};

if (!activityStore.form.search.request) searchForm.reset();
```

- Inputs write straight into `store.form.<x>.request…`.
- Validation uses `@schema` zod schemas; field errors land in
  `store.form.<x>.error.request[path]`.

Reference: `src/~activity/pages/Activities.page.tsx`.

---

## 4. Views and SolidJS

### 4.1 Views are presentational

**Data in via props, events out via callbacks.**

```tsx
// page — owns the store
<ActivityFilterPanel
  query={activityStore.form.search.request?.body.filters.query}
  onQueryChange={(q) =>
    setActivityStore('form', 'search', 'request', 'body', 'filters', 'query', q)
  }
/>

// view — props only
export const ActivityFilterPanel: Component<{
  query?: string;
  onQueryChange: (query: string) => void;
}> = (props) => ( … );
```

- No `handleApi`, no domain store imports in `view/`.
- Reading a **global** `@app` store for display (`appStore.state.loggedIn`,
  `LocationStore.navigate`) is tolerated, but prefer a prop.
- A component that really needs its own fetch + store state (popup form,
  self-contained toggle) goes in `modal/` or becomes a `*.controller.tsx` in
  `pages/`.
- Prop types come from `@schema` (`TActivityActivityGetActivity['res']['activity']`)
  or a type exported by the parent block.

Current violations to fix when touched:

- `~activity/view/blocks/activities/ActivityFilterPanel.tsx` — reads/writes `ActivityStore`
- `~activity/view/formFields/PostalCodeField.tsx`, `PostalCodeDrawer.tsx` — store + `handleApi` → move to `~activity/modal/`
- `~activity/view/ui/SaveActivityButton.tsx` — store + `handleApi`
- `~activity/view/ui/Activities.topbar.tsx`
- `~app/view/blocks/signup/Signup.form.tsx`
- `~app/view/blocks/homepage/category/HomepageCategories.tsx`
- `~app/view/blocks/homepage/heroBanner/HeroContent.tsx`
- `~account/view/blocks/SettingsUser.card.tsx`, `SettingsTimezone.card.tsx` — global `AppStore`, display only (low priority)

### 4.2 SolidJS rules (enforced by `eslint-plugin-solid`)

- Never destructure `props`; use `props.x` or `splitProps`.
- Components run once: conditionals live in JSX (`<Show>`, `<Switch>`/`<Match>`),
  never an early `return`.
- Lists use `<For>`; derived values are functions or `createMemo`.
- Type components as `Component<{…}>` from `@config/solidjs` (it is
  `ParentComponent`, so `children` is included).

---

## 5. Styling

### 5.1 Source of truth

Import `css` from `@config/solidjs`:

```tsx
import { Component, css } from '@config/solidjs';
import { screen } from '@config/style';
```

Never import `css`/`styled` from `solid-styled-components` directly, and never
import a `.css`/`.scss` file into a component. The only global stylesheet is
`src/index.scss` (see [5.9](#59-what-belongs-in-indexscss)).

`css()` is goober: it hashes the style object, inserts a rule, and returns a
class name. Every call is a new rule in the stylesheet, so call count matters.

---

### 5.2 Rule 1 — `css()` only inside `class={css({ ... })}`

```tsx
// ✅ correct
<programcard class={css({ display: 'block', padding: '16px' })}>

// ❌ wrong — evaluated once in the component body, never re-runs
const cardClass = css({ display: 'block', padding: '16px' });
<programcard class={cardClass}>

// ❌ wrong — style object held in a variable
const cardStyle = { display: 'block', padding: '16px' };
<programcard class={css(cardStyle)}>

// ❌ wrong — class string precomputed once
const classes = `${baseClass} ${props.type} ${props.disabled ? 'disabled' : ''}`;
<button class={classes}>
```

Reasons:

- A hoisted `css()` call reads `props`/signals **once**, so the element silently
  stops updating when those change.
- Styles hidden behind a variable are invisible when reading the JSX.
- The `class` attribute binding is the only place Solid re-evaluates the object.

Current violations to fix when touched:
`src/~activity/view/ui/Button.tsx:17-24,113-115`,
`src/~activity/view/blocks/activitydetail/ActivityDetailHeader.tsx` (`layout`),
`ActivityDetailActions.tsx` (`actionIcon`), `ActivityDetailBookNow.tsx` (`mobileOnlyClass`).

---

### 5.3 Rule 2 — group styles with nested selectors, never one `css()` per element

Children are styled as nested selectors inside a parent `css()` block. The
parent class scopes them, so selectors stay local to this component. How many
blocks you use depends on component size:

**Small component** (one visual region, roughly ≤ 10 styled elements):
**one `css()` on the root element.**

```tsx
// ❌ one css() per element
<programcard class={css({ display: 'block', padding: '16px' })}>
  <programheader class={css({ display: 'block' })}>
    <programtitle class={css({ fontSize: '20px', color: '#14213d' })}>
      …
```

```tsx
// ✅ one css() call; children are nested selectors
<programcard
  class={css({
    display: 'block',
    padding: '16px',
    backgroundColor: 'white',
    borderRadius: '16px',

    programheader: { display: 'block' },
    programtitle: {
      display: 'block',
      fontSize: '20px',
      color: '#14213d',
    },
    '&.compact': { padding: '8px' },
    [screen.minTablet]: {
      padding: '20px',
      programtitle: { fontSize: '22px' },
    },
  })}
>
  <programheader>
    <programtitle>…</programtitle>
  </programheader>
</programcard>
```

**Large component** (several distinct regions such as header / filters / list /
footer, or a root block that would grow past ~80 lines): **one `css()` per
region**, each holding that region's children as nested selectors. The root
keeps only the layout that ties the regions together.

```tsx
// ✅ large component — one block per region, children nested inside each
<filterpanel
  class={css({
    display: 'block',
    padding: '18px',
    borderRadius: '16px',
    backgroundColor: 'white',
    [screen.minTablet]: { padding: '20px' },
  })}
>
  <searchinput
    class={css({
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      borderRadius: '999px',
      searchicon: { flex: 'none', color: '#8a92a3' },
      input: { flex: '1', border: 'none', backgroundColor: 'transparent' },
      '&:focus-within': { borderColor: '#14213d' },
    })}
  >
    <searchicon><i class='fa fa-search' /></searchicon>
    <input type='search' />
  </searchinput>

  <filtergrid
    class={css({
      display: 'flex',
      gap: '12px',
      marginTop: '14px',
      overflowX: 'auto',
      postalcode: { flex: '0 0 100px' },
      distance: { flex: '0 0 84px' },
      button: { height: '36px', borderRadius: '999px' },
    })}
  >
    …
  </filtergrid>
</filterpanel>
```

Guidance for large components:

- A region is a meaningful block (a section, card, toolbar, list), not a single
  leaf element. Leaf elements (`span`, `i`, labels, single buttons) are always
  nested in their region's block.
- If a region is reused or has its own logic, extract it into a sub-component
  with its own root `css()` instead of adding another block.
- Aim for a handful of blocks per file. If you need many more, the component
  should be split.

Reference implementations: `src/@app/view/blocks/ContainerApp.tsx:22-53`,
`src/@app/view/nav/Sidepanel.tsx:19-108`,
`src/~account/view/blocks/SettingsUser.card.tsx`.

**Selector keys you may nest**

| Key | Meaning |
| --- | --- |
| `programtitle: {}` | descendant tag `programtitle` |
| `a: {}`, `i: {}` | descendant HTML tag |
| `'& > programtitle': {}` | direct child only |
| `'&:hover'`, `'&:focus-visible'` | pseudo-class on the element |
| `'&.active'`, `'&.compact'` | element with a class (use with `classList`) |
| `'&[aria-expanded="true"]'` | element with an attribute state |
| `[screen.mobile]: {}` | media query; may contain further nested selectors |

**Other cases where an extra `css()` is fine**

- The element is not a DOM descendant: portals, modals rendered at body level,
  overlay siblings outside the root.
- The component has multiple root elements (fragment returned from `<Show>` /
  `<For>` where no single wrapper exists).
- The rule set is genuinely shared by unrelated components — make it a small
  styled primitive in `@app/view/theme`, not a local variable.

---

### 5.4 Rule 3 — custom tags are the selector hooks

The project styles regions with lowercase custom tags instead of inventing class
names: `<programcard>`, `<programheader>`, `<sessionrow>`, `<user>`, `<item>`.

Rules:

- Lowercase, semantic, region-based. No hyphens (matches existing code).
- Don't reuse real HTML element names (`title`, `header`, `label`, `section`)
  as custom tags; a nested `label: {}` also matches every real `<label>` inside.
- **Every custom tag you render must be styled** in a `css()` block (or in
  `index.scss` if it is global). Custom tags are inline by default, so set
  `display`. `programspage` in `src/~activity/pages/Activities.page.tsx:78` is
  currently an unstyled tag — either style it or remove it.
- Tags are layout/grouping hooks only. Interactive elements must be real
  `<button>`, `<a>`, `<input>`.
- Tags are supported by TypeScript through the `IntrinsicElements` patch
  documented in `README.md`. If a tag shows a type error, that patch is missing
  in your editor — don't add `@ts-ignore`.
- Don't create a tag for a single property that belongs on the parent; add the
  property to the parent rule instead.

Nesting caveats:

- Parent rules such as `.go123 programtitle` have higher specificity than the
  child component's own `.go456`. That is intentional: it lets a parent adjust a
  child. Keep overrides minimal; don't style a child component's internals from
  the parent.
- Portalled content is not a descendant and will not match nested selectors.

---

### 5.5 Dynamic (reactive) values

Reading a signal inside `class={css({...})}` is tracked and does update, but it
re-hashes the whole style object on every change. Choose the cheapest tool:

| Need | Use |
| --- | --- |
| One color / size / offset that depends on state | `style={{ color: isSaved() ? '#1e3a5f' : '#57565C' }}` |
| Several values or theming | CSS variable on the element, consumed in `css` |
| Boolean modifier | `classList={{ active: … }}` + `'&.active': {}` |
| Accessibility state | `aria-expanded={…}` + `'&[aria-expanded="true"]': {}` |
| Static value | plain property in `css` |

```tsx
// ✅ dynamic color via style, static styles stay in css
<i
  class={css({ display: 'inline-flex', fontSize: '16px', cursor: 'pointer' })}
  style={{ color: isSaved() ? '#1e3a5f' : '#57565C' }}
/>

// ✅ several dynamic values via custom properties
<card
  class={css({ '--accent': 'currentColor', color: 'var(--accent)' })}
  style={{ '--accent': accentColor() }}
/>

// ✅ boolean state via classList
<programcard class={css({ '&.compact': { padding: '8px' } })} classList={{ compact: isCompact() }} />
```

Never use `style` for values that don't change — put them in `css`.

`style` objects use **kebab-case** keys (`'font-size'`, `'margin-top'`); `css`
objects use **camelCase** properties (`fontSize`, `marginTop`).

Current violations to fix when touched:
`src/~activity/view/ui/SaveActivityButton.tsx:82-91`,
`src/@app/view/nav/Sidepanel.tsx:87-98`, static `style={{}}` throughout
`src/~activity/view/blocks/activitydetail/*` and `src/~app/pages/Signup.controller.tsx`.

---

### 5.6 Composition and `props.class`

Components that accept a `class` prop must append it last so callers can still
override:

```tsx
class={[css({ ... }), props.class].filter(Boolean).join(' ')}
```

Reference: `src/@app/view/theme/Card.tsx:13-29`.

When the same styles apply to two alternative elements (`<a>` vs `<button>`),
render one element with `<Dynamic component={props.href ? 'a' : 'button'} class={css({...})}>`
instead of extracting a variable.

Never build classes with template literals:

```tsx
// ❌ existing anti-pattern
class={`fa fa-map-marker-alt ${css({ display: 'none' })}`}
// ✅ move the icon rule into the parent css block
class='fa fa-map-marker-alt'
// parent: { i: { display: 'none', [screen.desktop]: { display: 'inline-block' } } }
```

Current violations: `src/~activity/view/blocks/activities/ProgramCard.tsx:159-168,220-224`,
`src/~activity/view/ui/Activities.topbar.tsx:25-34`.

---

### 5.7 Breakpoints and type scale

- Use `screen` from `@config/style` (`mobile`, `maxTablet`, `tablet`, `minTablet`,
  `desktop`). Never write a raw `@media` in a component.
- Enhance upward with `minTablet`; use `mobile` only for genuine mobile-only
  overrides.
- Use `fontScale` from `@config/style` for font sizes when a scale step fits
  (`fontScale[300]` = 14px). Don't invent one-off rem values next to existing
  scale usage.

---

### 5.8 Ordering inside a `css` block

Keep the existing reading order so diffs stay reviewable:

1. display / position / layout
2. box model (margin, padding, width, border, radius)
3. typography
4. color / background / shadow
5. nested selectors
6. media queries

Put a comment above a non-obvious override (e.g. `// leftbar overlap margin adjustment`
in `ContainerWidth.tsx:17`). Delete commented-out CSS instead of leaving it in place
(`ContainerApp.tsx:25-30,42-44,50-52`).

---

### 5.9 What belongs in `index.scss`

Only global concerns:

- resets and element defaults
- third-party overrides (`.swal2-container`)
- global keyframes reused across components
- utility classes used by plain HTML (`.click`, `.float-right`)

Nothing component-specific. If a rule is used by one component, it goes in that
component's `css()` block.

---

### 5.10 Hard "don'ts"

- `const x = css({...})`, `const styles = {...}`, `const classes = ...`
- `class={someVariable}`
- `class={`... ${css({...})}`}` (template-literal concatenation)
- a separate `css()` on every element instead of nesting
- `!important` outside `index.scss`
- inline `@media` strings
- `styled()` / `createGlobalStyles()` for new code (not used in this repo)
- `style` props for static values
- unstyled custom tags
- editing `@schema/**` (generated; run `bun run getschema`)

---

## 6. Routing, naming, i18n, commands

### 6.1 Routing

- `App.tsx` mounts each domain at a prefix (`/app/*`, `/activities/*`,
  `/account/*`) via `lazy(() => import('~<domain>/<Domain>Routes'))`.
- A new domain needs: an alias in `tsconfig.json` (and `vite.config*.ts` if
  aliases are listed there), a `<Domain>Routes.tsx` default export, a lazy
  import + `<Route>` in `App.tsx`, and an entry in `preloadAllRoutes`.
- Login-only routes use `RouteWithLogin` from `@config/solidjs/RouteWithLogin`.
- Each `*Routes.tsx` ends with `<Route path='/*' component={NotFoundErrorScreen} />`.
- Navigate with `LocationStore.navigate`, or `useNavigateWithQuery` to keep query params.

### 6.2 Naming

| Kind | Pattern | Example |
| --- | --- | --- |
| Domain folder | `~<name>` | `~activity` |
| Domain router | `<Domain>Routes.tsx` | `ActivitiesRoutes.tsx` |
| Page | `<Name>.page.tsx` → `<Name>Page` | `ActivityDetail.page.tsx` |
| Controller | `<Name>.controller.tsx` | `Signup.controller.tsx` |
| Topbar | `<Name>.topbar.tsx` → `<Name>Topbar` | `Activities.topbar.tsx` |
| Card block | `<Name>.card.tsx` → `<Name>Card` | `SettingsUser.card.tsx` |
| Form block | `<Name>.form.tsx` | `Signup.form.tsx` |
| Store | `<Name>.store.ts` → `<Name>Store` | `Activity.store.ts` |
| Persisted state | `<Name>State.ts` | `ActivitiesState.ts` |
| API file | `<verb>.ts` | `get.ts`, `delete.ts` |
| Component | PascalCase, named export | `ProgramCard` |
| Custom tag | lowercase, no hyphen | `<programcard>` |

### 6.3 i18n

- All visible text goes through `t('key')` from `@config/i18n`.
- Keys are namespaced by domain: `activities.detail.save`, `account.settings.account`.
- Add keys to `public/locales/en`, then run `bun run synci18n`.
- No hard-coded fallbacks in JSX (`'Book Now'` in `ActivityDetailHeader.tsx`);
  fix the missing key instead.

### 6.4 Commands

| Command | Purpose |
| --- | --- |
| `bun start` | Dev server (http://localhost:3020) |
| `bun run tsc` | Type check |
| `bun run lint` | ESLint |
| `bun run getschema --<branch>` | Pull `@schema` from a backend branch |
| `bun run synci18n` | Sync locale files |

---

## 7. Review checklist

Copy this into the PR description:

```md
Structure
- [ ] No domain → domain imports; no @app/@config → domain imports
- [ ] Framework imports go through @config/*
- [ ] API functions are thin wrappers typed from @schema
- [ ] handleApi / domain store used only in pages, modals, *Routes.tsx
- [ ] Views take props and emit callbacks
- [ ] API results stored in TStoreResponse slots
- [ ] Props not destructured
- [ ] Text goes through t(); @schema not edited

Styling
- [ ] Every `css()` call is inline in `class={css({...})}`
- [ ] No style/class strings assigned to variables
- [ ] Small component: one `css()` on the root; large component: one per region
- [ ] Children nested as selectors, never one `css()` per element
- [ ] Every rendered custom tag is styled
- [ ] Media queries use `screen.*` and are nested in the block
- [ ] Dynamic values use `style` / `classList` / CSS variables
- [ ] `props.class` appended last where the component accepts it
- [ ] No new `!important`, no commented-out CSS

- [ ] bun run tsc and bun run lint pass
```

---

## 8. Migrating existing files

Do this incrementally. When you touch a block, merge its `css()` calls into its
parent block in the same change. Don't migrate a file you only read.

Highest-value targets (count of `css({` calls):

| File | Calls |
| --- | --- |
| `src/~activity/view/blocks/activities/ProgramSessionRow.tsx` | 19 |
| `src/~app/view/blocks/homepage/HomepageExploreCTA.tsx` | 18 |
| `src/~activity/view/blocks/activities/ProgramCard.tsx` | 17 |
| `src/~app/view/blocks/global/AppFooter.card.tsx` | 14 |
| `src/~activity/view/blocks/activitydetail/ActivityDetailTable.tsx` | 14 |

Migration steps:

1. Decide if the component is small (one block on the root) or large (one
   block per region) — see [5.3](#53-rule-2--group-styles-with-nested-selectors-never-one-css-per-element).
2. For each block, pick the element that wraps all the styled children of that
   region.
3. Move each child's declarations into a nested selector keyed by its tag.
4. Delete the child's `class={css({...})}`.
5. Hoist shared media queries into one `[screen.x]` entry per block.
6. If a child is a separate component, key the selector by that component's root
   tag (e.g. `sessionrow: { … }`) instead of adding a `class` prop.
7. Verify in the browser at mobile and desktop widths — nested specificity can
   surface overrides that were previously equal.

---

## 9. Optional enforcement

Not enabled yet. If you want lint to catch the two most common styling
regressions, add to `eslint.config.js`:

```js
'no-restricted-syntax': [
  'error',
  {
    selector: "VariableDeclarator[init.callee.name='css']",
    message: 'Call css() inline in class={css({...})}, not in a variable.',
  },
  {
    selector: "JSXAttribute[name.name='class'] TemplateLiteral",
    message: 'Use classList or nested CSS selectors instead of template literals.',
  },
],
```

Run `bun run lint` after adding it; the second rule will flag the known
violations listed in [5.6](#56-composition-and-propsclass).

---

## 10. Notes for AI agents

- Read this file before editing any `.ts`/`.tsx` file.
- Before creating a file, decide its layer (`@config` / `@app` / domain) and
  folder from [section 1](#1-project-structure). If two domains need it, it
  goes in `@app`.
- Before adding an import, check it against [section 2](#2-import-rules).
- New endpoint: add the function to `data/api/<verb>.ts`, add a
  `TStoreResponse` slot to the domain store, call `handleApi` from the page,
  pass the data to views as props.
- Match the surrounding file's visual style, but apply the rules above to new
  markup. Do not rewrite unrelated blocks.
- When adding a new styled element, first nest it into the nearest existing
  `css()` block (root for small components, its region for large ones). Add a
  new block only for a new region or under the exceptions in
  [5.3](#53-rule-2--group-styles-with-nested-selectors-never-one-css-per-element).
- When you remove a `css()` call, remove the now-unused import.
- Never "fix" styles by adding `!important`.
- Don't move files or fix listed violations unless the task asks for it or
  you are already editing that block.
- After changes, verify with `bun run tsc` and `bun run lint`.
