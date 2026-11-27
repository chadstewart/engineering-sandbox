# Implementation Plan: Showcase App Tests and Stories

This plan covers tests and Storybook stories for `apps/showcase`. CI is up to date: all workflows pin pnpm 12, so CI isn't part of this plan.

All paths are relative to `sandbox/apps/showcase/` unless they say otherwise. Each phase should be one commit or one small PR. `pnpm test` should pass at the end of every phase.

| Phase | Required? | What it delivers |
| --- | --- | --- |
| 0: Setup | Required | Vitest can render components, Storybook can load showcase components, and the folder layout is agreed |
| 1: Component tests | Required | Every conditional branch in the components is tested |
| 2: Storybook stories | Required | Every component has at least one story |
| 3: Unit tests | Required | Hooks, the data service and utilities are tested |
| 4: Routing tests | Required | The route tree works and two open routing questions are answered |
| 5: E2E smoke tests | Optional | The built site is checked in a real browser |

---

## Folder layout

Tests and stories go next to the code they cover, each in its own folder.

**Components** already have one folder each. Add `tests/` and `stories/` inside it:

```text
components/atoms/nav-item/
├── nav-item.tsx
├── tests/
│   └── nav-item.test.tsx
└── stories/
    └── nav-item.stories.tsx
```

If a folder holds more than one component, each component gets its own file in the same `tests/` and `stories/` folders. For example, `pages/showcase/` would have `index.stories.tsx` and `showcase-page-content.stories.tsx` side by side in `stories/`.

**Hooks, utilities, services and routes** are loose files in a shared folder. Their tests go in a `tests/` folder next to the file:

```text
lib/hooks/
├── use-main-nav.tsx
├── use-screen-size.tsx
└── tests/
    ├── use-main-nav.test.tsx
    └── use-screen-size.test.tsx
```

If you'd rather give each hook or utility its own folder, the component pattern above applies to them as well.

**Shared test helpers** are not tests of any one item. They live in the app-level `tests/utils/` folder.

---

## Phase 0: Setup

**Goal:** Vitest can render components through `@/` imports, coverage counts untested files, and Storybook can load any showcase component.

### Vitest

1. Add these dev dependencies: `jsdom`, `@testing-library/react`, `@testing-library/user-event` and `@testing-library/jest-dom`. Use versions that support Vitest 5.
2. Rewrite `vitest.config.ts`. Right now it exports only `sharedConfig`, so Vitest never sees `vite.config.ts`, and the `@/` alias and React plugin are missing.
   ```ts
   import { sharedConfig } from "@engineering-sandbox/vitest-config";
   import { defineConfig, mergeConfig } from "vitest/config";
   import viteConfig from "./vite.config";

   export default mergeConfig(
     mergeConfig(viteConfig, sharedConfig),
     defineConfig({
       test: {
         environment: "jsdom",
         setupFiles: ["./tests/setup.ts"],
         coverage: {
           include: ["src/**/*.{ts,tsx}"],
           exclude: [
             "src/**/tests/**",
             "src/**/stories/**",
             "src/lib/types/**",
             "src/main.tsx",
           ],
         },
       },
     }),
   );
   ```
   After the change, check that the merged config still has the shared `dist/` exclude and the blob reporter.
3. Add `tests/setup.ts`. It should import `@testing-library/jest-dom/vitest` and register `afterEach(cleanup)`.
4. Add `tests/utils/render-with-router.tsx`. It wraps a component in a small TanStack router that uses `createMemoryHistory({ initialEntries })`. It should return the router too, so tests can navigate.
5. Add `tests/utils/set-window-width.ts`. It sets `window.innerWidth` and fires a `resize` event inside `act()`.
6. Delete the placeholder test, `tests/test-file.test.ts`.

### Storybook

These changes are in `sandbox/apps/storybook/`.

1. **Make the `@/` alias work.** Storybook's `vite.config.ts` has no alias, so any showcase component that imports from `@/...` won't load. Add `"@": path.resolve(dirname, "../showcase/src")`. `packages/ui` doesn't use `@/` imports, so this alias won't clash with anything.
2. **Add a router decorator.** `NavItem`, `Logo`, `Nav`, the sidebar, the mobile header, the layouts and the home page all need a router, because they use `<Link>` or `<Outlet>`.
   - Add `@tanstack/react-router` as a dependency of the Storybook app.
   - Add a global decorator to `.storybook/preview.tsx` that renders each story inside a memory router.
   - Let stories set the starting URL and the content of a child route through `parameters`. The layout stories need that child route to fill their `<Outlet>`.
3. **Run story tests as part of `test`.** The Storybook app has no `test` script, so turbo never runs story tests.
   - Add `"test": "vitest run --project storybook"`.
   - Add a CI step that installs Playwright Chromium (`pnpm exec playwright install --with-deps chromium`).
   - Decide whether Storybook should feed the merged coverage report. It currently uses `coverage-v8`, but the shared config uses `istanbul`. The simplest option is to keep Storybook out of the merge.
4. **Move the existing story.** Move `components/pages/showcase/showcase-page-content.stories.tsx` to `components/pages/showcase/stories/`. The Storybook glob `apps/showcase/src/**/*.stories.*` already picks up files in `stories/` folders.

**Done when:**

- A throwaway test that renders `<Icon>` through an `@/` import passes.
- Coverage lists `src/` files at 0% instead of 0/0.
- The moved Showcase story still renders in Storybook.

---

## Phase 1: Component tests

**Goal:** test every conditional branch in the components, and the props, state or environment that decides which branch runs. Components with no branches don't get component tests. Their stories in Phase 2 cover them.

| Component | Branches to cover | What drives them |
| --- | --- | --- |
| `atoms/icon` | `size` defaults to 24 when not passed. `color` is forwarded only when set. | Props |
| `atoms/nav-item` | `internalUrl` renders a router `<Link>`; `externalUrl` renders an `<a>` with `target="_blank"`, `rel` and an external-link icon. The main icon renders only when `icon` is set. The lock icon renders only when `isProtectedLink === true`, not when it's `false` or missing. | `appUrl` shape, `icon` and `isProtectedLink` props |
| `atoms/nav-item-dropdown` | The icon renders only when `icon` is set. The text always renders. | Props |
| `molecules/logo` | `link` set to true wraps the heading in a link to `/`. `link` set to false or left out renders a plain heading. | `link` prop |
| `molecules/nav` | Items without `children` render as a `NavItem`. Items with `children` render an accordion. When the accordion is open, every child except the last has `border-b`, and this holds for 1, 2 and 3 children. Keys don't collide, so spy on `console.error` and check it isn't called. | Shape of `navItems` and accordion open/closed state |
| `molecules/showcase-card` | The image renders only when `imageLocation` is set. The live link renders only when `liveAddress` is set. The GitHub link always renders. Test all four combinations of the two optional fields. | Optional project fields |
| `organisms/footer` | The copyright year comes from the current date. Use `vi.setSystemTime` to pin the year. | System clock |
| `organisms/mobile-header` | The sheet starts closed. Clicking the menu trigger opens it and shows the nav. Closing it hides the nav again. | User interaction and sheet state |
| `particles/responsive-component` | The render prop receives the current width and gets the new width after a resize. | Window width |
| `templates/layout/main` | At 1280px and up, only the sidebar renders. Between 2px and 1279px, only the mobile header renders. At 0 or 1px, neither renders. Test 0, 1, 2, 1279 and 1280. Also check that going from 1279 to 1280 switches the layout. Use `findBy*`, because both parts are lazy-loaded. | Window width |
| `templates/layout/page` | The header shows "Home" when there's no first path segment. It shows "Home" when the segment contains `redirect`. Otherwise it shows the segment. Set the URL with `window.history.pushState` before rendering. | `document.location.href` |
| `pages/showcase` (`index.tsx`) | When the data service returns projects, the page renders one card each. When it returns `[]`, for example because the data was invalid, the page renders no cards and doesn't crash. Mock `handleProjectData` with `vi.mock`. | Output of `handleProjectData` |
| `pages/showcase` (`showcase-page-content.tsx`) | Renders N cards for N projects and none for an empty list. | `projectData` prop |

Components with no branches get stories only: `sidebar-content`, `sidebar-content-wrapper`, `sidebar-header`, `sidebar`, and the content and index components for the about, home and not-found pages. Phase 4 covers the titles that the page components set.

**Decisions to make before writing these tests:**

- Should each `ShowcaseCard` GitHub icon say "Engineering Sandbox GitHub Repo", or should it name the project?
- The About page links use `rel="noopener"`, and every other external link uses `noopener noreferrer`. Pick one and use it everywhere.

---

## Phase 2: Storybook stories for every component

**Goal:** every component in `src/components/` has a CSF3 story file in its `stories/` folder. Simple components only need a `Default` story.

**Conventions:**

- Use CSF3: `const meta = { component, title } satisfies Meta<typeof Component>`, with one exported object per story.
- Make titles follow the atomic folders. For example, `Showcase/Atoms/NavItem` or `Showcase/Templates/MainLayout`.
- Use realistic fixture data, with valid URLs.
- Add `play` functions only where there's an interaction worth checking.

| Component | Stories |
| --- | --- |
| `atoms/icon` | Default, CustomSize, CustomColor |
| `atoms/nav-item` | Internal, External, Protected, NoIcon |
| `atoms/nav-item-dropdown` | Default, NoIcon |
| `molecules/logo` | Plain, AsLink |
| `molecules/nav` | MainNav (uses the real `useMainNav` data), WithDropdown (an item with 3 children), with a `play` function that opens the accordion |
| `molecules/showcase-card` | Full, NoImage, NoLiveLink, Minimal |
| `molecules/sidebar-content` (`sidebar-content.tsx`) | Default, with fixture nav items |
| `molecules/sidebar-content` (`sidebar-content-wrapper.tsx`) | Default |
| `molecules/sidebar-header` | Default |
| `organisms/footer` | Default |
| `organisms/mobile-header` | Closed, plus Open with a `play` function that clicks the trigger and checks the nav is visible |
| `organisms/sidebar` | Default |
| `particles/responsive-component` | Default, with a render prop that prints the width |
| `templates/layout/main` | Desktop and Mobile, using the viewport parameter, with placeholder child content |
| `templates/layout/page` | Default, with placeholder child content |
| `pages/about` (content and index) | Default for each |
| `pages/home` (content and index) | Default for each. `HomePageContent` includes `TanStackRouterDevtools`, which renders its toggle inside the story. |
| `pages/not-found` (content and index) | Default for each |
| `pages/showcase` (content) | Move the existing story and convert it to CSF3. Stories: Default (4 projects), Empty |
| `pages/showcase` (index) | Default, which loads the real generated data |

**Done when:**

- Every `.tsx` component file under `src/components/` has a matching file in its `stories/` folder.
- Every story renders in Storybook without errors.
- The Storybook `test` script passes. The a11y addon stays on `test: 'todo'` for now, so a11y findings won't fail CI yet.

**Optional guard:** add a test in `tests/` that lists the component files under `src/components/` and fails when one has no matching story. That way a new component can't skip its story.

---

## Phase 3: Unit tests

| Item | Test location | Cases | Code change needed |
| --- | --- | --- | --- |
| `services/handle-project-data.ts` | `services/tests/` | Valid input gets sequential ids starting at 0. Invalid input returns `[]` and logs once. An empty array returns `[]`. | Export `parseProjectData`, so tests can pass it data directly. Replace the current log message with a descriptive one, because a test will now check it. |
| `lib/hooks/use-screen-size.tsx` | `lib/hooks/tests/` | Returns `window.innerWidth`, updates on `resize`, and removes its listener on unmount. | None |
| `lib/hooks/use-main-nav.tsx` | `lib/hooks/tests/` | Returns 4 items with ids 1 to 4. The internal URLs are `/`, `/about` and `/showcase`. The newsletter item is external. | None |
| `lib/util/update-title.ts` | `lib/util/tests/` | `updateTitle("About")` sets `"The Engineering Sandbox \| About"`. `updateTitle()` with no argument sets a title with no trailing space. | Drop the separator when there's no title. |

`project-data` already tests the Zod schema, so don't test it again here.

---

## Phase 4: Routing integration tests

**Goal:** test the real route tree and answer two open questions about it.

1. **Make the router testable.** Add a `createAppRouter(history)` factory to `router/router.tsx` and have `main.tsx` use it. Tests then call the same factory with a memory history.
2. **Add tests in `router/tests/router.test.tsx`:**
   - `/`, `/about` and `/showcase` each render their page and set `document.title`.
   - An unknown path renders the 404 page and sets its title.
   - Start at `/about`, navigate to `/showcase` on the client side, and check that the `PageLayout` `<h2>` reads "showcase". `PageLayout` reads `document.location.href` during render and doesn't subscribe to router state, so I expect this test to fail.
3. **If that test fails, fix `PageLayout`.** Read the path from `useLocation()` instead of `document.location.href`. Then update its Phase 1 tests to set the URL through the router instead of `window.history`.
4. **Fix the route parents.** The home, about and showcase routes declare `getParentRoute: () => rootRoute`, but they're mounted under `pageLayoutRoute`.
   - Point them at `pageLayoutRoute`.
   - Move `rootRoute` and `pageLayoutRoute` into their own module to avoid a circular import.
   - Run `tsc -b` afterwards, because TanStack's route types depend on the parent.

**Done when:** all routing tests pass, and the `PageLayout` header changes after client-side navigation.

---

## Phase 5 (optional): E2E smoke tests

1. Add `@playwright/test` and an `e2e/` folder at the app root, with a `playwright.config.ts` whose `webServer` runs `pnpm build && pnpm preview`.
2. Add 3 or 4 specs:
   - Every route loads, and an unknown path shows the 404 page.
   - At 1280×800, the Showcase link in the sidebar navigates to the Showcase page.
   - At 390×844, the menu sheet opens and its links navigate.
   - The Showcase page shows one card per entry in `project-data.json`.
3. Add an `e2e` script and its own CI job. Keep it out of `test-report`, the same way the `scripts/` tests are kept out.

This is the only phase that tests the generated data together with the built app.

---

## Summary

| Phase | Changes app code? | Size |
| --- | --- | --- |
| 0: Setup | Config only, in showcase and Storybook | Medium |
| 1: Component tests | Maybe: the two alt-text and `rel` decisions | Medium |
| 2: Stories | Moves one story and adds a story file for every component | Medium to large |
| 3: Unit tests | Yes: export `parseProjectData`, change the log message, fix the title spacing | Small |
| 4: Routing tests | Yes: router factory, `PageLayout` fix, route parents | Medium |
| 5: E2E | New config and CI job | Medium |

## Notes

- **CI:** all workflows use pnpm 12. `run-tests.yml` still uses `pnpm/action-setup@v4`, while the others use `@v6`. Both work, but you could make them match.
- **Already tested elsewhere:** `scripts/generate-project-data.ts` has its own test suite and CI workflow, and `packages/project-data` tests the schema. This plan doesn't touch either.
