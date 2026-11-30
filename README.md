# ![The Engineering Sandbox Logo](./misc/assets/engineering-sandbox-logo.png)

A full-stack platform built to simulate a production application, allowing for the testing of Software Development tools and techniques for learning purposes.

## Repository Layout

| Path | What it holds |
| --- | --- |
| [`sandbox/`](./sandbox) | The main project: a Turborepo + pnpm monorepo with the Showcase front-end, shared packages, Storybook and CI scripts. See [sandbox/README.md](./sandbox/README.md). |
| [`services/`](./services) | Third-party services the monorepo may need, one sub-folder per service (e.g. `database/` for PostgreSQL, `secrets-manager/infisical/` for Infisical). Each currently contains a `Dockerfile`. |
| [`misc/docs/`](./misc/docs) | Project documentation. `misc/docs/plans/` holds implementation plans and is git-ignored. |
| [`misc/assets/`](./misc/assets) | Images and other static assets used by the docs. |
| [`.devcontainer/`](./.devcontainer) | Dev container definition that installs the monorepo's dependencies on creation. |
| [`.github/workflows/`](./.github/workflows) | CI workflows that run on pull requests. |

## Prerequisites

- Node 26
- pnpm 12

Alternatively, open the repository in the provided dev container, which runs `pnpm ci` in `sandbox/` after it is created.

## Getting Started

All app and package commands run from the `sandbox/` folder:

```sh
cd sandbox
pnpm install
pnpm dev
```

See [sandbox/README.md](./sandbox/README.md) for the full list of commands.

## Git Flow

Work happens on feature branches, which merge into `dev` through pull requests. Only pull requests from `dev` can merge into `main` (enforced by the `Main Branch Protection` workflow). Do not commit directly to `dev` or `main`.

## Continuous Integration

Every pull request runs these workflows against `sandbox/`:

| Workflow | Command |
| --- | --- |
| Code Quality Check | `pnpm run format-and-lint` |
| Build Projects | `pnpm run build` |
| Run Tests | `pnpm run test-report` |
| Run Script Tests | `pnpm run test:scripts` (only when `sandbox/scripts/` or `sandbox/packages/project-data/src/` change) |
