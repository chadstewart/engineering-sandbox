# Showcase

`@engineering-sandbox/showcase` is the front-end of the Engineering Sandbox. It lists every project in the monorepo that is marked ready for display.

## Stack

- React 19 + TypeScript, bundled with Vite
- [TanStack Router](https://tanstack.com/router) for routing (routes are defined in code, not file-based)
- Tailwind CSS v4, with components from [`@engineering-sandbox/ui`](../../packages/ui) (shadcn/ui)
- [`react-icons`](https://react-icons.github.io/react-icons/) for icons
- Vitest + Testing Library, using the shared [`@engineering-sandbox/vitest-config`](../../packages/vitest-config) React preset

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About |
| `/showcase` | Showcase: a card for each ready project |
| anything else | Not Found |

Routes live in [`src/router/`](./src/router). Every page renders inside the main layout and the page layout from [`src/components/templates/layout/`](./src/components/templates/layout).

## Project Data

The Showcase page reads `@engineering-sandbox/project-data/project-data.json`, which the root `generate:project-data` script builds from each `apps/projects/*/showcase.json`. Turbo runs that script before this app's `dev`, `build`, `check-types` and `test` tasks. [`src/services/handle-project-data.ts`](./src/services/handle-project-data.ts) validates the data and gives each project an `id`. If the data is invalid, it logs an error and the page shows no projects.

## Folder Structure

```text
src/
  components/      Atomic Design: atoms, molecules, organisms, templates, pages, particles
  lib/             Hooks, types and utilities
  router/          Route definitions
  services/        Data loading
  styles/          Global CSS
tests/             Test setup and shared test helpers (imported with the @tests alias)
```

Components follow the container / presentation pattern: for example, `pages/home/index.tsx` is the container and `pages/home/home-page-content.tsx` is the presentation. Tests sit in a `tests/` sub-folder and stories in a `stories/` sub-folder next to the code they cover. `@/` is an alias for `src/`.

## Commands

From this folder, or from `sandbox/` with `pnpm --filter @engineering-sandbox/showcase <command>`:

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the Vite dev server |
| `pnpm build` | Type-check and build to `dist/` |
| `pnpm check-types` | Type-check the app, its tests and its stories |
| `pnpm preview` | Serve the production build |
| `pnpm test` | Run the tests once |
| `pnpm test:watch` | Run the tests in watch mode |

Running `pnpm dev` or `pnpm build` from `sandbox/` also generates the project data first. Run it from there if `project-data.json` is missing.

## Storybook

Stories in this app are rendered by the shared Storybook instance in [`apps/3rd-party-apps/storybook`](../3rd-party-apps/storybook). This app does not depend on Storybook itself: its stories are type-checked through `apps/3rd-party-apps/storybook/tsconfig.stories.json`, which `tsconfig.json` references.
