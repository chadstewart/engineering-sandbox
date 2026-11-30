# AGENTS.md

## Monorepo Overview

- This is a Turborepo monorepo managed with `pnpm`
- **apps/showcase**: Showcase for all projects in monorepo and is the Front-End of the repo
- **apps/projects**: Independent projects which all require a valid showcase.json
- **packages/\***: Packages that all first-party projects can share
- **packages/ui**: Sharable UI library for React projects
- **packages/vitest-config**: Test config all projects **MUST** use
- **apps/3rd-party-apps**: Supportive apps not owned by the repo, e.g. Storybook
- **scripts/\***: Custom scripts for CI/CD, e.g. project showcase data

## Commands

- **Install**: `pnpm install`
- **Build Everything**: `pnpm build`
- **Rebuild Everything**: `pnpm build --force`
- **Build 1 package**: `pnpm --filter <package name> build`
- **Full check before PR**: `pnpm verify`
- **Lint/fix**: `pnpm format-and-lint:fix`
- **Test CI Scripts**: `pnpm test:scripts`
- **Reset Dependencies**: `pnpm clear-deps`

## Monorepo Rules & Conventions

- **Internal Dependencies**: Link local packages using `"workspace:*"` in `package.json`. Never use relative imports across package boundaries unless explicitly stated/documented (e.g., do not import `../../packages/ui/src/button`)
- **UI Architecture**: UI should be architected using Atomic Design unless otherwise stated. Components with anything but presentation logic should be split into Container / Presentation pattern unless otherwise stated. The presentation and container files should be separate with the container being `index.tsx`
- **Testing**: All projects, unless otherwise stated/documented, should use `packages/vitest-config`. Unit tests should be co-located in the folder it is testing in a sub-folder called `tests`
- **Testing CI**: `pnpm test:scripts` will run all the tests for CI/CD scripts. Only run these tests when content in the `scripts` folder has changed but run `pnpm verify` as well once tests pass
- **Storybook**: All projects with UI, unless otherwise stated/documented, should create stories that will be rendered by `apps/3rd-party-apps/storybook`. All stories should be co-located with the UI they are meant for in the sub-folder `stories`. Do not add Storybook to a project's dependencies, stories are type-checked through `apps/3rd-party-apps/storybook/tsconfig.stories.json`. Here's a guide to add to the Storybook instance [ADD_EXTERNAL_PROJECTS_README.md](apps/3rd-party-apps/storybook/ADD_EXTERNAL_PROJECTS_README.md)
- **Do not make development changes in apps/3rd-party-apps/\***: Apps in this folder are not owned by this repo and only assist projects in the repo. Do not attempt any development work in any app in this folder unless explicitly. Only configuration changes described in [ADD_EXTERNAL_PROJECTS_README.md](apps/3rd-party-apps/storybook/ADD_EXTERNAL_PROJECTS_README.md) are allowed, nothing else

## Package-Specific Instructions

- **Scoping:** Check for a local `AGENTS.md` inside `apps/` or `packages/` before modifying files in those directories
