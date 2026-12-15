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
  ~activities/        domain: activity pages (search, detail, saved)
  App.tsx             root router; imports each domain's *Routes.tsx (pages inside stay lazy)
  Document.tsx        the HTML document shell (SSR)
  client-setup.ts     browser-only, awaited before the app renders or hydrates
                      (Capacitor: loads saved preferences); keep it small
  index.scss          the only global stylesheet
```

Path aliases (`tsconfig.json`): `@schema/*`, `@config/*`, `@app/*`, `~app/*`,
`~account/*`, `~activities/*`. Always import across folders through an alias;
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
| `@config/solidjs` | Re-exports of `solid-js`, `@solidjs/web`, `@solidjs/router`, `@solidjs/meta`, `css`; `onBrowser`, `useHydrated`, `ClientOnly`, `CsrRouteGate`, `defineRoutes` (adds `ssr: false`), `Redirect`, `absoluteUrl`, `injectStyle`, `useNavigateWithQuery`, `setSignalPath`; stores: `createStore` (setter takes Solid 2 drafts or Solid 1 paths; a no-op on the server), `reconcile`, `snapshot`, `mergeSlot`, `setStorePath`, `validateRequestOrSetStoreError`, `uuid` |
| `@config/axios` | `publicApi`, `authdApi`, `handleApi`, `routeDef`, `createHandleApiResource` |
| `@config/i18n` | `t()` |
| `@config/intl` | Date/time formatting (cached presets), timezone names, country/language display names, country/language data. Locale comes from `initIntl()` (wired in `AppStore`); import only from `@config/intl` |
| `@config/style` | `screen` breakpoints |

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
| `@app/locale` | Locale list (`locales`, `isLocale`, `DEFAULT_LANGUAGE`, `languagePath`, `DEFAULT_TIMEZONE`), unicode subsets |
| `@app/types.d.ts` | Global types (`TStoreResponse`) |

Anything used by two or more domains belongs here.

### 1.5 Domain folder layout (`~<domain>/`)

```
~activities/
  ActivitiesRoutes.tsx      domain router (export default; its pages are lazy)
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
| One page (or one feature) | `~<domain>/view/blocks/` — group in `blocks/<page>/` once a page has several | `~activities/view/blocks/activitydetail/ActivityDetailDates.tsx` |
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
   `*Routes.tsx`.

Current violations to fix when touched:

- `src/@app/view/theme/LoginSignupButton.tsx:5` imports `Button` from
  `~activities` → move `Button` to `@app/view/theme`.
- `src/@app/view/nav/Topbar.tsx:5` imports a logo from `~app/view/media` →
  move it to `@app/view/assets`.
- `src/~nearme/pages/NearmeArticleActivities.controller.tsx` imports
  `ProgramList` from `~activities` → move the program list (`ProgramList`,
  `ProgramCard`, `ProgramSessionRow`, `SaveActivityButton`) to `@app`.
- `src/~nearme/NearmeRoutes.tsx` imports `SiteFrame` from `~app` → move
  `SiteFrame` (and what it renders) to `@app/view/blocks`.
- Default exports in `~activities/view/formFields/*` and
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
- A route with `ws` must also have `api`. The websocket runs only in CSR and
  app builds (see [3.5](#35-what-runs-where-server-vs-browser)); the SSR
  website sends every call over HTTP, and a `ws`-only route fails there with
  "Connection error".

Reference: `src/~activities/data/api/get.ts`, `src/~app/data/api/get.ts`.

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
  const [store, setStore] = createStore<ActivityStore>({
    state: initialActivityState, // what the server renders
    /* … */
  });
  // persisted state: loaded once live, then saved on every change
  onBrowser(() => {
    const persisted = readActivityState();
    // merge in place (reconcile): only what differs re-renders
    setStore((s) => {
      reconcile(persisted)(s.state);
    });
    createRoot(() =>
      createEffect(
        () => JSON.stringify(store.state),
        (json) => storeActivityState(JSON.parse(json))
      )
    );
  });
  return { activityStore: store, setActivityStore: setStore };
});
```

- Every API result sits in a `TStoreResponse<T>` slot (`isReady`,
  `isResponseError`, `isRequestError`, `request`, `data`, `error`, `message`).
- Group slots by `state`, plain data keys, `form`, `not_form`.
- Return `{ <name>Store, set<Name>Store }`; consumers destructure the store
  module, never the store itself.
- Persisted state: zod schema + `validateJsonSchema` + `preferences`
  (`ActivitiesState.ts`). Start from the defaults and load the saved state in
  `onBrowser`: the server renders the defaults, and hydration must too.
- One store module serves every server request, so the setter does nothing
  on the server (see [3.5](#35-what-runs-where-server-vs-browser)).
- `setStore('a', 'b', value)` (Solid 1 path, objects merge) and
  `setStore((s) => { s.a.b = value; })` (Solid 2 draft) both work.
- Update in place, don't replace containers: `s.list.push(x)`,
  `s.list.splice(i, 1)`, `s.user.name = n`; whole objects arriving from
  outside (persisted state, a refetch) merge with `reconcile(data)(s.target)`.
  A fresh object/array re-renders every reader under it (dev warning
  `IMMUTABLE_UPDATE_IN_STORE`).

Reference: `src/~activities/data/store/Activity.store.ts`.

### 3.3 Fetching — `handleApi`

```ts
handleApi({
  route: getActivity({ params: { activityId: params.id } }),
  setResponse: (responseBody) => {
    setActivityStore('activity', params.id, responseBody);
  },
});
```

- Call only from pages, modals and `*Routes.tsx`, inside `onBrowser`, an
  event handler or an effect's `apply`, never directly in a component body:
  once the page is live (any client navigation) it writes the slot at once,
  and a store write while rendering throws (`REACTIVE_WRITE_IN_OWNED_SCOPE`)
  and halts the app.
- A call with `setResponse` is a browser call: skipped on the server, and
  held until the page is live during hydration. Data the server must render
  (SEO pages, titles) goes through `createHandleApiResource` instead:

  ```ts
  const activity = createHandleApiResource(() => params.id, {
    route: (activityId) => getActivity({ params: { activityId } }),
    readCache: (activityId) => activityStore.activity[activityId],
    setResponse: (activityId, r) => setActivityStore('activity', activityId, r),
    ssr: true, // the <head> depends on it
  });
  ```

- `createHandleApiResource(read, { … })` follows `createEffect(read, apply)`:
  `read` tracks what the data depends on and returns it (a value, or a
  JSON-serializable object such as `{ id, lang }`); `route`, `readCache` and
  `setResponse` receive that value. `ssr: true`: the server loads the data
  and waits for it before sending the page (title, meta, 404/301 status).
  `ssr: false` (default): loaded only in the browser once the page is live;
  the server renders the not-ready state (`isReady: false`).

- `createHandleApiResource` returns an accessor to a derived store (a
  projection): the page renders from it only, and every answer is reconciled
  into it, so a refresh keeps unchanged records (no list rebuilds). The store
  slot is a cache: `readCache` reads it once per key, each answer is copied
  into it (other views may read it), and a later visit shows the cached answer
  at once and refreshes it in the background. To remount a page per record,
  wrap its body in `<Show when={params.id} keyed>`.
- `route` is required: pass the `routeDef` returned by the API function.
  A `ws` route without `_id` is one-way: it is sent fire-and-forget and
  `setResponse` is never called.
- `handleApi` shows error/success alerts itself; pass `hideErrorAlert: true`
  for silent background calls.
- Render the slot with `<Loading parameter={store.slot} isEmpty={…} emptyLabel={t('…')} />`.
- A page that reads `createHandleApiResource` data wraps its body in its own
  boundary, keyed by what it shows: `<Loading on={params.id} fallback={<Skeleton />}>`
  (Solid's `Loading`). Without it, a navigation keeps the previous page on
  screen until the data lands.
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

// browser only: the server renders the empty form
onBrowser(() => {
  if (!activityStore.form.search.request) searchForm.reset();
});
```

- Inputs write straight into `store.form.<x>.request…`.
- Validation uses `@schema` zod schemas; field errors land in
  `store.form.<x>.error.request[path]`.

Reference: `src/~activities/pages/Activities.page.tsx`.

### 3.5 What runs where: server vs browser

| Code | Server | Browser |
| --- | --- | --- |
| Component bodies, JSX, memos | ✅ | ✅ (must render the same during hydration) |
| `if (isServer) …` | ✅ | ❌ |
| `onBrowser(() => …)` | ❌ | ✅ once live: after hydration, or after mount on a client navigation |
| `createEffect(read, apply)`: the `apply` half | ❌ | ✅ |
| Event handlers | ❌ | ✅ |

- Anything per-visitor or per-device (persisted state, login, `window`,
  `localStorage`, timers, listeners, form defaults) goes in `onBrowser`. A
  cleanup is returned from it:

  ```ts
  onBrowser(() => {
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  });
  ```

- Never write a store in a component body: it is skipped on the server and
  breaks hydration in the browser. Write in `onBrowser`, an effect's `apply`
  or an event handler.
- UI that only the browser can decide (the language picker, a logged-in
  menu) renders behind `useHydrated()`, so the server HTML stays neutral.
- Server-only per-request values: `getRequestEvent()`, `language()` and
  `intlLocale()` / `intlTimeZone()` (they read the request on the server).

**Build flags** (`define` in `.config/vite.config.ts`, declared in
`src/@app/types.d.ts`) are compile-time constants: they say which build this
is, not which side runs the code. The unused branch is compiled out.

| Flag | True in |
| --- | --- |
| `__SSR__` | the SSR build (`start:ssr`, `vite.config.ssr.ts`), on the server **and** in its browser bundle; it also serves `/.web-app-manifest.json` and `/.web-app-origin-association` |
| `__CAPACITOR__`, `__ANDROID__`, `__IOS__` | the Capacitor app builds (always CSR) |
| `__PROD__` / `__TEST__` | `--mode prod` / every other mode |

- Server or browser: `isServer` / `onBrowser`. Which build: the flags.
  `if (__SSR__)` is also true in the browser of an SSR page.
- Capacitor plugins (`@capacitor/*`, `@capgo/*`) are app-only: import them
  dynamically inside `if (__CAPACITOR__) { … }`, never at the top of a file.
  Web builds (CSR, SSR) mark them external and fail with "imported in a web
  build" when one survives. A new Capacitor package goes into
  `CAPACITOR_PACKAGES` in `.config/vite.config.ts`; web builds fail until it
  is listed. Dev (`bun start`) doesn't check, so run
  `bun run build` after touching one.
- The SSR website opens no websocket: `App.tsx` starts `socket` only when
  `!__SSR__` (CSR and the apps). Code that needs the socket checks
  `socket._on`, as `handleApi` does.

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

- `~activities/view/blocks/activities/ActivityFilterPanel.tsx` — reads/writes `ActivityStore`
- `~activities/view/formFields/PostalCodeField.tsx`, `PostalCodeDrawer.tsx` — store + `handleApi` → move to `~activities/modal/`
- `~activities/view/ui/SaveActivityButton.tsx` — store + `handleApi`
- `~activities/view/ui/Activities.topbar.tsx`
- `~app/view/blocks/signup/Signup.form.tsx`
- `~app/view/blocks/homepage/category/HomepageCategories.tsx`
- `~app/view/blocks/homepage/heroBanner/HeroContent.tsx`
- `~account/view/blocks/SettingsUser.card.tsx`, `SettingsTimezone.card.tsx` — global `AppStore`, display only (low priority)

### 4.2 SolidJS rules (enforced by `eslint-plugin-solid`)

- Never destructure `props`; use `props.x` or `omit(props, 'a', 'b')`.
- Components run once: conditionals live in JSX (`<Show>`, `<Switch>`/`<Match>`),
  never an early `return`.
- Lists use `<For>`; derived values are functions or `createMemo`. Key lists
  whose items are refetched: `<For each={…} keyed={(item) => item.id}>`.
- `createEffect(read, apply)` takes two functions: `read` tracks and returns a
  value, `apply` does the side effect with it (browser only). `apply` reads
  nothing reactive: return what it needs from `read`.
  `apply` runs only when `read` returns a different value: to react to any
  change of an object, return all of it (`JSON.stringify(store.x)`), not a
  summary such as `Object.keys(x).length > 0`.
- Props and signals are read in JSX, memos or `read` functions, never copied
  into a `const` in the body (`const tz = props.x.tz` freezes it). Same for
  `<For>` row callbacks: they run once per row, so derive inside with
  `createMemo` or read in the row's JSX.
- Solid 2 attributes: `class` takes a string, object or array (there is no
  `classList`); ARIA states are strings (`aria-expanded={open() ? 'true' : 'false'}`);
  attribute names are lowercase (`maxlength`, `tabindex`).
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
`src/~activities/view/ui/Button.tsx:17-24,113-115`,
`src/~activities/view/blocks/activitydetail/ActivityDetailHeader.tsx` (`layout`),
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
| `'&.active'`, `'&.compact'` | element with a class (`class={[css({…}), { active: … }]}`) |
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
- Never name a custom tag after a real HTML or SVG element. The browser and
  the compilers treat it as that element:
  - `<title>` in the body is a real title element: hidden by default, and
    search engines may read it (the server HTML sends it as is).
  - `<text>`, `<line>`, `<image>`, `<filter>` are SVG elements: a `<text>`
    at the root of a JSX template compiles to SVG and renders nothing.
  - `<label>` gets the global `label` rule (pointer cursor) and form
    semantics, and a nested `label: {}` also matches every real `<label>`
    inside.
  - Prefix the region instead: `featuretitle`, `ctatext`, `sectionbadge`,
    `skeletonline`.
- Real elements used for what they are stay: `section`, `article`, `nav`,
  `footer`, `main`, `small`, form `<label>`s, SVG elements inside `<svg>`.
- **Every custom tag you render must be styled** in a `css()` block (or in
  `index.scss` if it is global). Custom tags are inline by default, so set
  `display`. `programspage` in `src/~activities/pages/Activities.page.tsx:78` is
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
| Boolean modifier | `class={[css({…}), { active: … }]}` + `'&.active': {}` |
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

// ✅ boolean state via a class object
<programcard class={[css({ '&.compact': { padding: '8px' } }), { compact: isCompact() }]} />
```

Never use `style` for values that don't change — put them in `css`.

`style` objects use **kebab-case** keys (`'font-size'`, `'margin-top'`); `css`
objects use **camelCase** properties (`fontSize`, `marginTop`).

Current violations to fix when touched:
`src/~activities/view/ui/SaveActivityButton.tsx:82-91`,
`src/@app/view/nav/Sidepanel.tsx:87-98`, static `style={{}}` throughout
`src/~activities/view/blocks/activitydetail/*` and `src/~app/pages/Signup.controller.tsx`.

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

Current violations: `src/~activities/view/blocks/activities/ProgramCard.tsx:159-168,220-224`,
`src/~activities/view/ui/Activities.topbar.tsx:25-34`.

---

### 5.7 Breakpoints and type scale

- Use `screen` from `@config/style` (`mobile`, `maxTablet`, `tablet`, `minTablet`,
  `desktop`). Never write a raw `@media` in a component.
- Enhance upward with `minTablet`; use `mobile` only for genuine mobile-only
  overrides.
- Use `fontScale` for font sizes when a scale step fits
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
  `/account/*`) by importing `~<domain>/<Domain>Routes` **statically**; every
  page inside a `*Routes.tsx` is `lazy()`. Don't make the route tables lazy:
  a lazy table loads only at `hydrate()`, the page hydrates before the router
  can match it, and the page re-renders and refetches its data.
- A new domain needs: an alias in `tsconfig.json` (and `vite.config*.ts` if
  aliases are listed there), a `<Domain>Routes.tsx` default export, an import
  + route in `App.tsx`, and its table added to `preloadAllRoutes`.
- A `*Routes.tsx` exports `defineRoutes([...])`: one root route `'/'` whose
  `component` is the domain layout (`SiteFrame`, `ContainerApp`…, rendering
  `props.children`) and whose `children` are the pages.
- Pure CSR routes: `ssr: false` on the route (`defineRoutes` from
  `@config/solidjs`; it covers every route under it). The server sends the
  bare document only (no app, layout or page; cacheable
  `Cache-Control: public, …`, the same for every such URL), and the browser
  renders the whole app (`CsrRouteGate` in `App.tsx`). Unknown paths under
  such a route answer 200: their 404 screen renders in the browser. Use it
  for per-visitor pages with nothing to index (search) and every login-only
  page. Inside an SSR page: `<ClientOnly fallback={…}>`.
- Login-only routes: `{ path: …, ssr: false, component: withLogin(Page) }`
  (`@app/view/auth/RouteWithLogin`), or `withLogin(Layout)` on an
  `ssr: false` domain root. The browser shows the page when logged in,
  otherwise `AuthRequiredErrorScreen` (`noindex`).
- Each `*Routes.tsx` ends with `{ path: '/*', component: NotFoundErrorScreen }`.
- Status codes: render `NotFoundErrorScreen` (404) or `<Redirect status={301} href=… />`
  where the decision is made; data they depend on is read with
  `createHandleApiResource(…, { ssr: true })`.
- Navigate with `LocationStore.navigate`, or `useNavigateWithQuery` to keep query params.

### 6.2 Naming

| Kind | Pattern | Example |
| --- | --- | --- |
| Domain folder | `~<name>` | `~activities` |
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

- All visible text goes through `t('key')` from `@config/i18n`. `t()` is
  synchronous: the server reads a namespace file the first time a render
  needs it (that render waits) and keeps it for every later request, and
  sends the namespaces a page renders inside the page (hydration data); the
  browser fetches any other namespace when first used, showing `&nbsp;`
  until it lands. In CSR nothing is fetched until the language is known.
  A new namespace file needs no code change.
- SSR language comes from `?l=` only (default `en`), never from headers: a
  CDN may serve the HTML to anyone. Once live, the browser shows `?l=` if
  present, else the visitor's saved choice, else the browser's language.
- Keys are namespaced by domain: `activities.detail.save`, `account.settings.account`.
- Add keys to `public/locales/en`, then run `bun run synci18n`.
- No hard-coded fallbacks in JSX (`'Book Now'` in `ActivityDetailHeader.tsx`);
  fix the missing key instead.

### 6.4 Commands

| Command | Purpose |
| --- | --- |
| `bun start` / `bun run start:ssr` | Dev server, CSR / SSR (http://localhost:3050, the origin the API allows) |
| `bun run tsc` | Type check |
| `bun run lint` | ESLint |
| `bun run build` / `bun run build:ssr` | Web build, CSR into `build/` / SSR into `build/client` + `build/server` (both clear `build/` first); fails if a Capacitor plugin is imported outside `if (__CAPACITOR__)` |
| `bun run serve` / `bun run serve:ssr` | Preview the matching build (http://localhost:4173) |
| `bun run getschema --<branch>` | Pull `@schema` from a backend branch |
| `bun run synci18n` | Sync locale files |
| `bun run sync:android:test` / `:prod`, `sync:ios:*` | Capacitor app build (CSR, into `build-app/`) + `cap sync` |
| `bun run buildapp` | Android/iOS release build (`.scripts/script.build-app.ts`) |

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
- [ ] No custom tag named after an HTML/SVG element (`title`, `text`, `label`…)
- [ ] Media queries use `screen.*` and are nested in the block
- [ ] Dynamic values use `style` / class objects / CSS variables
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
| `src/~activities/view/blocks/activities/ProgramSessionRow.tsx` | 19 |
| `src/~app/view/blocks/homepage/HomepageExploreCTA.tsx` | 18 |
| `src/~activities/view/blocks/activities/ProgramCard.tsx` | 17 |
| `src/~app/view/blocks/global/AppFooter.card.tsx` | 14 |
| `src/~activities/view/blocks/activitydetail/ActivityDetailTable.tsx` | 14 |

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
    message: 'Use class arrays/objects or nested CSS selectors instead of template literals.',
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
