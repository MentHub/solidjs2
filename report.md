# Port report: `menthub-kids-solid-app` → `solidjs2`

This compares the original app (Solid 1.9, rendered only in the browser) with
this project (Solid 2.0, rendered on the server and hydrated in the browser).
The code rules that came out of the port are in [AGENTS.md](AGENTS.md); this
report covers what changed and why.

**In one paragraph:** the app now renders on the server (SSR) and the browser
takes over the server's HTML (hydration). Most changes follow from that. Code
must say whether it runs on the server, in the browser, or both. Stores start
from the same defaults on both sides and load visitor data only once the page
is live. Pages that need data for search engines load it on the server through
the new `createHandleApiResource`. The Solid 1 APIs (`Suspense`, `createResource`,
`onMount`, `splitProps`, `<Routes>`) are replaced by their Solid 2
equivalents. The Android and iOS app is still built without SSR, as before.

---

## 1. Platform and tooling

| | Original | Now |
| --- | --- | --- |
| Solid | `solid-js` 1.9 | `solid-js` 2.0, `@solidjs/web`, `@solidjs/signals`, `@solidjs/meta` |
| Router | `@solidjs/router` 0.9 (`<Routes>/<Route>` JSX) | `@solidjs/router` 2 (route tables, `createRouter`) |
| Rendering | browser only | SSR with hydration (`start:ssr`); browser only still possible (`start`) |
| Build | Vite 5, `vite-plugin-solid` | Vite 8, `@solidjs/vite-plugin` (start mode) |
| Entry | `index.html` + `src/index.tsx` | `src/Document.tsx` (HTML shell) + `src/App.tsx`; the plugin generates the entries |
| CSS-in-JS | `solid-styled-components` | `goober` directly, wrapped in `@config/solidjs/css.ts` |
| i18n | `@solid-primitives/i18n` | own implementation in `@config/i18n` (no library) |
| Toasts | `solid-toast` (never called) | removed; alerts stay on `sweetalert2` |
| TypeScript | 5.9 | 7.0 |
| Lint | ESLint 9 + `typescript-eslint` + `eslint-plugin-solid` 0.14 | oxlint with `eslint-plugin-solid` 0.20 (Solid 2 rules), `.config/oxlint.config.ts` |
| Config files | `vite.config*.ts` at the root | `.config/vite.config.ts`, `vite.config.ssr.ts`, `vite.config.android.ts`, `vite.config.ios.ts` |
| tsconfig | `moduleResolution: node`, `baseUrl: src`, aliases relative to `src` | `moduleResolution: bundler`, `isolatedModules`, aliases from the root, `jsxImportSource: @solidjs/web` |

**Scripts** in `package.json`:
- **New:** `start:ssr`, `build:ssr`, `serve`, `serve:ssr`, `dev`.
- **Web builds carry no Capacitor plugin code:** every `@capacitor/*` / `@capgo/*` import is behind `if (__CAPACITOR__)` and compiled out. Web builds also mark the packages listed in `CAPACITOR_PACKAGES` external (all 11 in `package.json`; a Capacitor package missing from the list fails the build), and a `web-without-capacitor` plugin fails the build if one is still imported (tested with a temporary unconditional `import('@capacitor/share')`: both web builds fail and name the chunk) (checked: no `registerPlugin` or `appUrlOpen` in the CSR or SSR output; both are in the app build). `public/.capgo` (live-update bundles) and `public/.well-known` (app links) are still copied into the web build, as in the original: the apps fetch them from the website.
- **Moved:** the `sync:*` and `buildapp` scripts read their config from `.config/`.
- **Changed:** `lint` now runs oxlint.
- **Same:** `getschema`, `synci18n`, `getqr`, husky and lint-staged.

**Domain rename:** `~activity` is now `~activities`, and the `~events` alias
was dropped because it had no folder.

**Not carried over:** `README.md`, `CLAUDE.md` and `.gitattributes`
(`* text=auto eol=lf`). Add `.gitattributes` back if the LF-only rule still
applies.

---

## 2. `@config`

### 2.1 `@config/solidjs`

| Original | Now |
| --- | --- |
| Re-exports `solid-js`, `solid-js/web`, router, `css` from `solid-styled-components` | Re-exports `solid-js`, `@solidjs/web`, `@solidjs/router`, `@solidjs/meta` (`Title`, `Meta`, `Link`…), `css` from `./css` |
| `Suspense`, `ErrorBoundary`, `createResource`, `onMount`, `on`, `splitProps`, `Index`, `render` | `Loading`, `Errored`, `onSettled`, `omit`, `merge`, `isHydrating`, `HydrationScript`, `httpStatus`, `httpHeader`, `getRequestEvent` |
| `Route`, `Routes`, `Router` | `createRouter`, `useRouteMatches`, and the project's own `defineRoutes` |
| `RouteWithLogin.tsx` (a JSX route) | moved to `@app/view/auth/RouteWithLogin.tsx` as `withLogin(Page)` |

New files:

| File | Purpose |
| --- | --- |
| `browser.ts` | `onBrowser(fn)` runs `fn` once in the browser after the page is live, and `fn` may return a cleanup. `startBrowser()` is called once from `App.tsx`. `isBrowserLive()` |
| `useHydrated.ts` | `false` on the server and during hydration, `true` once live. Guards UI that only the browser can decide |
| `clientOnly.tsx` | `ClientOnly` (renders its children only in the browser). `defineRoutes` with `ssr: false` per route. `CsrRouteGate` makes the server send only the bare document for `ssr: false` routes, with a cacheable header |
| `css.ts` | goober `css()` made safe for SSR: each server render collects its own rules into the HTML `<head>` instead of one shared, ever-growing sheet. `injectStyle(id, css)` adds global CSS such as `@font-face` |
| `Redirect.tsx` | redirect that also sets the HTTP status (301/302) on the server |
| `siteUrl.ts` | `absoluteUrl`, `siteOrigin` for canonical and Open Graph URLs |

### 2.2 Stores (`@config/solidStore`, now merged into `@config/solidjs`)

- The original `@config/solidStore` folder is merged into `@config/solidjs`: import `createStore`, `reconcile`, `validateRequestOrSetStoreError`… from `@config/solidjs`.

- **`createStore` is now a wrapper** (`createStore.ts`):
  - The setter accepts both Solid 2 drafts (`setStore((s) => { s.a = 1 })`) and Solid 1 paths (`setStore('a', 'b', v)`), so the original store calls kept working.
  - **On the server the setter does nothing.** One server process renders every visitor's request, so a write would leak data between visitors.
- **New exports:**
  - `reconcile` merges new data into existing objects without replacing them.
  - `snapshot` replaces `unwrap` (the alias was removed).
  - `mergeSlot`
  - `storePath`
- `produce` was removed: Solid 2 setters already take drafts. A path setter given a function uses its return value, so `setStore('a', produce(fn))` set `a` to `undefined`; the draft form `setStore((s) => { … })` replaces it.

### 2.3 `@config/axios`

- **Both axios instances use the `fetch` adapter.** During hydration Solid replays a page's data loading against a `fetch` that never answers. With the old XHR adapter, each hydrated page would have sent its requests twice.
- **`handleApi` changes:**
  - `setResponse` is optional, and the call returns a Promise of the response.
  - A call with `setResponse` is a browser call. On the server it is skipped, and during hydration it waits until the page is live.
  - Alerts are never shown on the server.
  - A websocket-only route settles with an error when the socket is off, instead of hanging forever.
- **New `createHandleApiResource`** loads data that the server must render, such as SEO pages and titles:
  - It returns an accessor to a derived store (`createProjection`), and each new answer merges into it in place.
  - **On the server** it waits for the data when `ssr: true` is set, so the title and meta tags are in the first `<head>`. The browser then reuses the server's answer, so hydration sends no request.
  - **In the browser** a page seen before shows its cached answer at once and refreshes it in the background. During that refresh the response reads `isReady: false` while keeping its data, so `Loading` shows the green bar over the cached content, as a `handleApi` slot does. This covers a `Link` click on the current page (it remounts the page through `/!`).
  - The store slot becomes a one-way cache of the latest answer.
  - **Retry:** the returned response has a `reFetch` that reloads the page's own data, so `ErrorCard` shows its Retry button on these pages too. In the original, Retry only existed for `handleApi` slots. While it reloads, the response reads as not ready, so `Loading` shows the loading bar. The reload starts one tick after the click; started at the same moment, Solid kept the bar off screen until the answer landed.
- **The websocket client moved** from `@app/utils/websocket.ts` to `@config/axios/websocket.ts` (exported from `@config/axios`), so it imports nothing from `@app`. The app hands it its message handler: `socket.onMessage = websocketMessageHandler`. `App.tsx` starts it in the browser for CSR and the Capacitor apps only (the original had `socket.start()` commented out) and reconnects on login or logout (`changeUser`). It starts only once the first session answer is in (one effect over `authStore.session.isReady` and the login), so it connects as the right user and isn't restarted by that first answer; `stop()` leaves a still-connecting socket to its own `onopen` (closing it logged "closed before the connection is established"). SSR builds never open it (new `__SSR__` build flag): the website calls the API over HTTP.

### 2.4 `@config/i18n`

The original created a resource per namespace, tied to `AppStore`
(`initI18n(store)`). It is rewritten:
- **Server:** nothing is preloaded. A namespace file is read the first time a render needs it (that render waits for it), then kept for every later request, so `t()` answers synchronously from then on. There is no namespace list to keep in sync. Each render sends the browser only the namespaces that page used, inside the page's hydration data.
- **Browser:**
  - The language comes from `setLanguage(ln)`, which `AppStore` calls.
  - A namespace is fetched only the first time `t()` needs it.
  - `t()` returns a non-breaking space until the text arrives.
  - In browser-only mode nothing is fetched until the language is known.
- **`getLocaleFile(ln, path)`** (internal, not exported) reads `public/locales/<ln>/<path>` for the i18n loader. **`getQrFile(ln, path, json?)`** reads `public/qr/<ln>/<path>`. Each is self-contained: from disk on the server, by fetch in the browser. The near-me pages re-read their QR files on a language change and render the 404 screen when the language has no file.

### 2.5 `@config/intl`

- **`intlLocale()` and `intlTimeZone()` work per request on the server:**
  - `@app` registers the rules with `initRequestIntl`.
  - The language comes from `?l=`.
  - The timezone comes from Cloudflare's `cf-timezone` header.
- **New `renderedIntl`:** the browser reads the language and timezone the page was rendered with (`<html lang data-tz>`) and formats dates the same way during hydration.

### 2.6 Fonts (`@config/typography` → `src/@font`)

- **Typography moved:** `@config/typography`, `@config/style/font-scale.ts` and `@app/font` are combined into `src/@font` (alias `@font`).
- **Imports changed:** use `import { fontScale } from '@font'` instead of `@config/style`.
- **SSR:** fonts are injected with `injectStyle`, so they also work in server renders.
- **Roboto dropped:** only Inter and Poppins remain.
- **Not documented:** `@font` is missing from AGENTS.md.

### 2.7 Other

- `@config/jsx.d.ts` adds the custom tags (`<programcard>`…) to the JSX types, so editors no longer need the patch described in the original README.

---

## 3. `@app`

### 3.1 Stores

| | Original | Now |
| --- | --- | --- |
| Initial state | read from `localStorage` / `window` / `navigator` while the module loads | fixed defaults (`initialAppState`, `DEFAULT_DIMENSIONS`, `isOnline: true`…) that the server and the hydrating browser share |
| Persisted state | read at creation; `createEffect(() => storeAppState(store.state))` | loaded inside `onBrowser` and merged with `reconcile(persisted)(s.state)`; saved through a two-part effect |
| Window listeners (`online`, `resize`, PWA install) | attached while the module loads | attached inside `onBrowser` |
| Language | `setLocale` wrote the store; `initI18n(store)` reacted | `setLocale` also calls `setLanguage(ln)`. Once live, `?l=` wins, then the saved choice, then the browser's language |
| `LocationStore` | stored the router's `Location` object, replaced arrays | stores a plain `{ pathname, search, hash }`. Updates in place: `reconcile` the path segments, `history.unshift` |

### 3.2 New in `@app`

| File | Purpose |
| --- | --- |
| `locale/locales.ts` (additions) | `isLocale`, `DEFAULT_LANGUAGE`, `DEFAULT_TIMEZONE`, `languagePath` next to `locales` |
| `utils/requestIntl.ts` | SSR rules for language (`?l=` only, never `Accept-Language`, because a CDN may cache the HTML) and timezone (`cf-timezone`) |
| `utils/getLanguage.ts` | picks a supported language from `navigator.languages` |
| `view/auth/RouteWithLogin.tsx` | `withLogin(Page)` shows the page when logged in, otherwise `AuthRequiredErrorScreen` (`noindex`). Browser only |
| `view/seo/SeoHead.tsx` | title, description, canonical URL, `hreflang` per language, Open Graph and Twitter tags |

### 3.3 Changed in `@app`

- **`preferences.ts`:**
  - On Capacitor, `init()` still loads every key before the app starts. It is now awaited in `src/client-setup.ts` instead of `index.tsx`, for Capacitor builds only: the web reads `localStorage` on demand, so the web build skips it.
  - On the web, the server never touches `localStorage`.
- **`appDimensions.ts`:** gives a fixed size on the server, so server and browser render the same layout.
- **Views:** about 25 files, almost all mechanical Solid 2 changes:

| Solid 1 | Solid 2 |
| --- | --- |
| `Suspense` | `Loading` |
| `splitProps` | `omit` |
| `.map()` in JSX | `<For>` |
| `classList` | `class={[…, { active }]}` |
| `onMount` / `createEffect` + `onCleanup` touching `document` | `onBrowser` with a returned cleanup |
| copying props into consts | accessors |

`ReadMoreText`, `ErrorScreenBlock` and `AppLanguage` also had read-once bugs fixed.

---

## 4. `App.tsx`

| | Original | Now |
| --- | --- | --- |
| Mounting | `index.tsx` called `render()`, waited for `preferences.init()` behind a `LoadingBar`, then lazy-loaded `App` | the plugin hydrates `App`; `client-setup.ts` awaits `preferences.init()` first (Capacitor only) |
| Routes | `<Routes>` JSX; each domain router lazy-loaded | `createRouter({ routes })` with each domain's route table imported statically. The pages inside stay lazy |
| `/` | effect that navigated to `/app` | `ssr: false` route: the server sends the CSR shell (200, cacheable) and the browser's `<Redirect href='/app' />` moves on |
| `/account/*` | wrapped in `<RouteWithLogin>` | `ssr: false` + `withLogin(AccountLayout)` in `AccountRoutes.tsx` |
| Window handlers, invite code | set during render | inside `onBrowser` |
| Effects | `createEffect(() => …)`, side effects inside | two-part `createEffect(read, apply)`: login state → signup modal, `isOnline` → session check, `tabbar` → class on `<body>` (was `#root`) |
| Route preloading | `setTimeout(preload, 5000)` | browser: same 5 s delay; server: every page preloaded at startup so `ssr: true` data starts in time |
| Server startup | — | preloads every page and registers the per-request language and timezone rules (translation files load on first use) |
| Language picker | rendered when `!languageInit` | also requires `useHydrated()`, so the server HTML never contains it |
| Boundaries | nested `Suspense` | `<CsrRouteGate>` → one root `<Loading fallback={<SkeletonBasic />}>` |
| `<Toaster>` | rendered | removed |
| `<Title>` | — | `Octopus` default, overridden by pages |
| Capacitor `appUrlOpen` | registered at render, never removed | inside `if (__CAPACITOR__) onBrowser(...)`, removed on cleanup. Push-token hash saved only when the API call succeeds (was saved even on failure) |

`Document.tsx` replaces `index.html`. It renders `<html lang data-tz>` from the
request, so the browser can format the same way during hydration.
Its head carries the original's viewport (`viewport-fit=cover` for the
Capacitor safe areas), app-name and theme-colour meta tags, the Font Awesome
stylesheet. It no longer loads Google Fonts: the original's stylesheet
(Baloo 2, Chewy, Fredoka One) was render-blocking on every page, and only
Fredoka One was used, by the home page's hand-drawn headings. Fredoka One is
now an `@font` font (`fredoka-one`, Fontsource on jsDelivr like Poppins,
`latin` only) that `HomePage` loads with `useFont` in its body, so each
server render of `/app` carries its `@font-face` and no other page loads it. The default description is a `<Meta>` in
`App.tsx` (`t('app.meta.description')`), so a page's own description
replaces it. SSR web builds also link `/.web-app-manifest.json` and
`/.web-app-origin-association`; `.config/webAppFiles.ts` emits them into
`build/client` (and the dev server serves them) with the original's content,
`octopus.menthub.com` in `prod` mode and `octopus.menthub.in` otherwise. `/!` is a blank route
that `Link` passes through to remount the current page.

`Link` reads the current path from the router (`useLocation()`), not from
`LocationStore`, which is filled only in the browser. The server HTML already
carries the `active` class; before this, an SSR page's links lost it until the
first in-app navigation.

---

## 5. Coding style changes

### 5.1 Stores

- **Defaults first:** stores start from what the server renders. Visitor and device data (saved state, login, `window`) is loaded in `onBrowser`.
- **Never write a store in a component body.** Write in `onBrowser`, an effect's second function, or an event handler. Store writes on the server do nothing.
- **Update in place:** `s.list.push(x)`, `s.user.name = n`. Data arriving from outside is merged with `reconcile(data)(s.target)`.
  - Replacing a whole object or array re-renders everything that reads it.
  - Solid warns about it in dev (`IMMUTABLE_UPDATE_IN_STORE`).
- **Both setter forms work:** the Solid 1 path form `setStore('a', 'b', v)` still works through the wrapper, and new code may use drafts.
- **`undefined` keeps the key:** Solid 1 deleted a property set to `undefined`; Solid 2 keeps it. `setStorePath` (used by `validateRequestOrSetStoreError`) created missing parents only when the key was absent, so after any `handleApi` request (which writes `error: undefined`) every later `validate` threw `Cannot set properties of undefined (setting 'request')`. A form then worked once: the postal code drawer's second save, and every search after the first. It now also creates the parent when it is `null`/`undefined`.
- **Multi-select filters** (category, type) merged into the stored list in place (`reconcile`) instead of replacing it.
- **Session user** (`handleSessionResponse`) merged into `state.user` in place; a new object on every session answer replaced `user.pic` each time.
- **No store writes while rendering:** Solid 2 throws on them (`REACTIVE_WRITE_IN_OWNED_SCOPE`) and stops all updates (`REACTIVITY_HALTED`). `SavedActivitiesPage` called `handleApi` in its body: fine on a direct load (it waits until live), but on a client navigation it wrote `isReady` at once, so opening saved activities from the tabbar froze the app. It now calls it in `onBrowser`.

### 5.2 Effects and reactivity

- **Two-part effects:** `createEffect(read, apply)` replaces `createEffect(() => …)`. `read` tracks and returns plain values; `apply` does the side effect and reads nothing reactive. `apply` runs only in the browser.
  - An effect must not track what its own `apply` writes (`EFFECT_WRITES_OWN_SOURCE`): `ActivitiesLayout` read `saved.isReady` and its request wrote it; it now tracks the login only (`untrack` for the check).
  - Derived UI reads the router directly, not `LocationStore`'s copy (written by an effect after each navigation): the tabbars' `active` checks read `useLocation()`, so links don't render one frame with a stale path (`EFFECT_RELAY_TEAR`).
  - `useFont` reads the language subsets once, untracked (called while `HomePage` renders: `STRICT_READ_UNTRACKED`).
  - `SiteFrame` wraps the page in its own `<Loading on={location.pathname}>`: while a page's code or data loads, the navbar and footer show with a skeleton instead of the previous screen held (`SILENT_HOLD`, e.g. `/` → `/app`).
  - `apply` runs only when `read` returns a different value. A Solid 1 effect re-ran on every store value it read; a `read` that returns a summary (a boolean) loses that. The activities search returned "has any filter" and searched only once; it now returns the filters serialized (`JSON.stringify`), so every change searches.
- **No copying into consts:** props and signals are not copied into a `const` in the body. Derive with a function or `createMemo`.
  - The original had several of these, which froze timezones in `ProgramCard`, `ProgramSessionRow` and the calendar.
- **Writable derived signals:** `createSignal(() => default)` replaces "effect copies a value into a signal" (calendar `selectedDay`, `ReadMoreText`).
- **List keys:** lists of refetched items are keyed: `<For each keyed={(i) => i.id}>`.

### 5.3 Fetching: `handleApi` and `createHandleApiResource`

**`handleApi`** — browser-only data (search, saved, forms, actions):

| Original | Now |
| --- | --- |
| called in the page body | same call; skipped on the server, held until live during hydration |

**`createHandleApiResource`** — data the server must render:

| Original | Now |
| --- | --- |
| `handleApi` + `activityStore.activity[id]` | `const slot = createHandleApiResource(() => params.id, { route, readCache, setResponse, ssr: true })`; render from `slot()` |
| `createResource` (near-me pages) | `Loading` + async memo with `deferStream` |
| Page title set nowhere | `<SeoHead>` / `<Title>` from data, in the first `<head>` |
| Unknown id → empty page with error alert | `NotFoundErrorScreen` with HTTP 404 |

### 5.4 Loading

- **Boundaries:** Solid's `<Loading>` replaces `<Suspense>` (12 uses → 0).
  - `App.tsx` has one root boundary.
  - A page that reads `createHandleApiResource` data adds its own, keyed by the record: `<Loading on={params.id} fallback={<SkeletonBasic />}>`. Without it, a navigation keeps the previous page on screen until the data lands.
- **Name clash:** the project's `@app/view/theme/Loading` (the slot status view: `parameter`, `isEmpty`, `emptyLabel`) is unchanged. Where both are needed, one is imported under another name (`Loading as LoadingBoundary` or `Loading as LoadingSlot`).
- **Error card:** its labels go through `t()` (`app.error.error`, `app.error.retry`) instead of the original's hard-coded `Error..` and `Retry`. Retry works on `createHandleApiResource` pages too (see 2.3).
- **Remount per record:** `<Show when={params.id} keyed>{(id) => …}</Show>` remounts a page body per record. It is used on activity detail, where components assume one activity per mount.

### 5.5 Translations

- **Usage unchanged:** `t('key')`, with keys in `public/locales/<ln>/<ns>.json` (copied unchanged from the original).
- **Synchronous `t()`:** it no longer depends on a resource, and shows a non-breaking space until a namespace arrives in the browser.
- **New namespace files** need no code change: the server reads them when a page first uses them.
- **Language sources:**
  - On the server the language comes only from `?l=`.
  - In the browser, `?l=` wins, then the saved choice, then the browser's language.
  - `AppLanguage` asks the user only when none of these is known.
- **Dates:** `@config/intl` formatting follows the store's language and timezone, so dates re-render when the language changes.

### 5.6 CSS

- **Same API:** `css` is still imported from `@config/solidjs` with the same object syntax, so 394 → 395 calls are untouched. Under it is plain goober, made safe for SSR.
- **`class` attribute:** Solid 2 has no `classList`. `class` takes a string, an array or an object: `class={[css({…}), { active: x() }]}` (16 uses → 0 in components).
- **Attributes:** ARIA states are strings (`aria-expanded={open() ? 'true' : 'false'}`), and attribute names are lowercase (`maxlength`, `tabindex`).
- **Global CSS** that is not a goober class goes through `injectStyle`, which also works on the server.
- **No HTML element names as custom tags:** the original used `<title>`, `<text>` and decorative `<label>` tags. With SSR a `<title>` in the body is a real title element (hidden by default, and search engines may read it), and `<text>` is an SVG element. Renamed: `featuretitle`/`featuretext` (FeatureCard), `ctabadge`/`ctatitle`/`ctatext` (HomepageExploreCTA), `sectionbadge` and `sectionsubtitle` (SectionHeader), `skeletonline` (SkeletonBasic). The badges also lose the pointer cursor the global `label` rule gave them. Semantic tags (`section`, `article`, `nav`, `footer`, `main`, `small`) and form labels stay.
- **Unchanged and still open:** the AGENTS.md §5 rules (inline `css()` only, one block per region, nested custom tags) and the listed violations. The port didn't do drive-by restyling.

---

## 6. Capacitor, Android, iOS

| | Original | Now |
| --- | --- | --- |
| Rendering | browser only | browser only (`createViteConfig(false, platform)`); no SSR in the app |
| Config | `vite.config.android.ts` / `ios.ts` at the root | `.config/vite.config.android.ts` / `ios.ts` |
| Output | `build-app/` | `build-app/`. The Solid plugin forces `dist/client`, so a post plugin (`out-dir` in `.config/vite.config.ts`) sets the folders for every build: CSR `build/` (as in the original), SSR `build/client` + `build/server` (an SSR build deletes `build/` first, so a previous CSR build's files don't stay beside them), apps `build-app/`. CSR and app builds put the plugin's throw-away prerender server bundle in `node_modules/.solid-prerender` (in `dist/server` it left an empty `dist/`). Production SSR reads locale and QR files from `build/client` (`PUBLIC_DIR` overrides) |
| Flags | `__ANDROID__`, `__IOS__`, `__CAPACITOR__`, `__TEST__`, `__PROD__` | same; the web build compiles all Capacitor code out |
| `capacitor.config.ts` | `webDir: 'build-app'` | identical |
| `android/`, `ios/`, `assets/`, `icons/` | — | copied from the original (git-tracked files only, so no keystores) |
| `public/.capgo`, `.well-known` (app links), `_headers` | — | copied |
| Packages | `@capacitor/*` 8, `@capgo/inappbrowser` | same versions |
| Preferences | `index.tsx` awaited `preferences.init()` | `src/client-setup.ts` awaits it before render or hydration, in Capacitor builds only |
| Deep links / Logify login / push token | in `App` body | same logic, inside `onBrowser`, listener removed on cleanup |
| `inAppUrlOpen`, `shareLink` | Capacitor branches | restored unchanged |
| `.scripts/script.build-app.ts` | root config paths | `.config/` paths, `BUILD_DIR = build-app`, `/// <reference types="bun-types" />` for Node types |
| `.gitignore` | — | adds `build-app`, `build-apk`, `android/keystore.properties`, `android/app/*.jks`, `.keys` |

**Signing:** keystores and `.keys` are not copied. Copy them from the original
by hand before a release build.

**Not tested:** `cap sync` and native builds on a device.

---

## 7. Other changes

- **Pages without SSR** (`ssr: false` in a route table):
  - Covers activity search (`/activities`), saved activities and every `/account` page.
  - The server sends only the bare document, cacheable and identical for every such URL, and the browser renders the rest.
  - Unknown paths under these routes answer 200; their 404 screen appears in the browser.
- **SEO:**
  - Activity detail and near-me pages render on the server with title, meta tags, canonical URL and `hreflang`.
  - Unknown records answer 404.
- **Near-me:**
  - Article data moved to `~nearme/data/article/get.ts`.
  - Pages read it through `Loading` and memos instead of `createResource`.
  - The article's matching activities load on the server (`NearmeArticleActivities.controller.tsx`, `createHandleApiResource` with `ssr: true`); the download CTA follows them. A failed search shows the error card with Retry inside the section (no popup). The controller imports `ProgramList` from `~activities` (listed in AGENTS.md §2).
  - `NearmeRoutes` still imports `SiteFrame` from `~app`; you chose to leave that domain-to-domain import as is.
- **Route tables:** each `*Routes.tsx` exports `defineRoutes([...])` with a layout root and lazy pages, instead of a component that renders `<Routes>`.
- **`~sample`:** the demo domain is deleted.
- **AGENTS.md:** updated for everything above (§1.3, §3.2–3.5, §4.2, §6.1, §6.3, §6.4).

---

## 8. Open items

| Item | Detail |
| --- | --- |
| Websocket | CSR and app builds only; connects (server answers pings). SSR opens no socket. Not tested: realtime pushes, a login change while connected, Capacitor |
| Translations | `app.meta.description`, `app.error.error` and `app.error.retry` are in `en` only: run `bun run synci18n` (until then `?l=es`/`fr` pages show the raw keys, e.g. `{app.error.retry}`) |
| Docs | `@font` is not described in AGENTS.md; `README.md` was not carried over |
| Not tested | logged-in flows (Logify login, account pages, saved activities, session expiry: an API answer with `requirelogin` sets `AppStore` to logged out, as in the original); `/` for a logged-in visitor (the session answer should move it to `/activities`); a production preview with hydration; visual parity at mobile and desktop widths; Capacitor on a device; a failing background refresh in `createHandleApiResource` (a slow one was tested); Retry when the answer failed on the server (tested only after a failed browser request, on activity detail and the near-me article) |
