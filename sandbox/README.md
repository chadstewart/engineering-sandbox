# Engineering Sandbox Monorepo

A [Turborepo](https://turborepo.dev) monorepo managed with [pnpm](https://pnpm.io). It holds the Showcase front-end, the independent projects it showcases, the packages they share, and supporting apps such as Storybook.

## What's Inside

### Apps

| Path | Package | Description |
| --- | --- | --- |
| [`apps/showcase`](./apps/showcase) | `@engineering-sandbox/showcase` | The repo's front-end: a React + Vite app that lists every project in the monorepo. See [apps/showcase/README.md](./apps/showcase/README.md). |
| [`apps/projects/*`](./apps/projects) | — | Independent projects. Each must contain a valid `showcase.json` (see [Project Showcase Data](#project-showcase-data)). There are none yet. |
| [`apps/3rd-party-apps/storybook`](./apps/3rd-party-apps/storybook) | `@engineering-sandbox/storybook` | Storybook 10 instance that renders the stories of `packages/ui` and `apps/showcase`. Not owned by this repo; see [ADD_EXTERNAL_PROJECTS_README.md](./apps/3rd-party-apps/storybook/ADD_EXTERNAL_PROJECTS_README.md) to add a project to it. |

### Packages

| Path | Package | Description |
| --- | --- | --- |
| [`packages/ui`](./packages/ui) | `@engineering-sandbox/ui` | Shared React UI library built on shadcn/ui, Radix and Tailwind CSS v4. |
| [`packages/project-data`](./packages/project-data) | `@engineering-sandbox/project-data` | Zod schemas for `showcase.json`, plus the generated `project-data.json` the Showcase app reads. |
| [`packages/vitest-config`](./packages/vitest-config) | `@engineering-sandbox/vitest-config` | Shared Vitest configs and setup. Every project must use it. |
| [`packages/tailwind-base`](./packages/tailwind-base) | `@engineering-sandbox/tailwind-base` | Base Tailwind CSS stylesheet. |
| [`packages/tsconfig-base`](./packages/tsconfig-base) | `@engineering-sandbox/tsconfig-base` | Base `tsconfig.json` that other packages extend. |

### Scripts

[`scripts/`](./scripts) holds custom scripts for CI/CD. `generate-project-data.ts` reads every `apps/projects/*/showcase.json` and writes the ready projects to `packages/project-data/generated/project-data.json`.

### Tooling

- [TypeScript](https://www.typescriptlang.org/) for static type checking
- [Biome](https://biomejs.dev) for formatting and linting
- [Vitest](https://vitest.dev) and Testing Library for tests, with shared versions pinned in the `testing` catalog of `pnpm-workspace.yaml`
- [Storybook](https://storybook.js.org) for developing UI components in isolation

## Commands

Run these from this folder:

| Command | What it does |
| --- | --- |
| `pnpm install` | Install dependencies |
| `pnpm dev` | Start every app and package in dev mode |
| `pnpm dev:update-project-data` | Regenerate project data, then start dev mode |
| `pnpm build` | Generate project data and build everything |
| `pnpm --filter <package name> build` | Build a single package |
| `pnpm check-types` | Type-check every first-party app and package |
| `pnpm test` | Run every first-party test suite |
| `pnpm test-report` | Run the tests and produce a merged coverage report |
| `pnpm test:scripts` | Test the scripts in `scripts/` (kept out of `pnpm test`) |
| `pnpm format-and-lint` | Check formatting and lint with Biome |
| `pnpm format-and-lint:fix` | Fix formatting and lint issues with Biome |
| `pnpm verify` | Lint, type-check and test: run this before opening a pull request |
| `pnpm clear-deps` | Remove installed dependencies |

Apps under `apps/3rd-party-apps/` are skipped by `check-types` and `test`.

## Project Showcase Data

Each project in `apps/projects/<name>/` needs a `showcase.json` that matches `showcaseSchema` in [`packages/project-data/src/project-data-types.ts`](./packages/project-data/src/project-data-types.ts):

```json
{
  "title": "My Project",
  "subTitle": "Optional subtitle",
  "imageLocation": "Optional image path",
  "description": "What the project does",
  "liveAddress": "https://optional-live-site.example",
  "githubAddress": "https://github.com/...",
  "ready": true
}
```

Only projects with `"ready": true` appear in the Showcase. If any `showcase.json` is missing or invalid, generation fails and lists every broken project. Generation runs automatically before the Showcase app builds, type-checks, tests or starts in dev mode.

## Conventions

- Link local packages with `"workspace:*"`. Don't import across package boundaries with relative paths.
- Build UI with Atomic Design and split components into container and presentation parts.
- Put unit tests in a `tests/` sub-folder next to the code they test.
- Put stories in a `stories/` sub-folder next to the UI they cover. Storybook renders them from `apps/3rd-party-apps/storybook`.

See [AGENTS.md](./AGENTS.md) for the full list.
