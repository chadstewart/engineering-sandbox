# AGENTS.md

## Repo Overview

- **sandbox/\***: Turborepo-based monorepo, main project
- **services/\***: 3rd-party services the monorepo may need, e.g. Secrets Manager, Database
- **misc/docs**: All documentation for the project goes here unless explicitly stated otherwise

## Conventions

- **Developement is focused in sandbox/\***: Most development will take place in `sandbox/`. Only run turbo and pnpm within that folder
- **Toolchain dependencies**: This repo leverages pnpm 12 and Node 26 by default
- **Git Flow**: feature branch → dev → main. Do not commit directly to dev or main, all commits must be merged into dev through pull requests and only pull requests from dev can merge into main
- **Git Commit Conventions**: Any development work must be done in a feature branch made from dev. Whenever doing direct development work or executing on a implementation plan, after verifying your work is completed, commit the work with a concise commit message unless otherwise stated
- **Third-Party Services**: Major 3rd party services go here, for example, if a project needs PostgreSQL, configurations and supporting files such as docker files will be defined in a sub-folder in `services/`
- **Agents-Generated Implementation Documentation**: All documents surrounding implementation goes in `misc/docs/plans` and are never meant to be committed unless explicitly stated otherwise. Do not remove the `misc/docs/plans` entry from `.gitignore`

## Reference Documents

- Further documentation on sandbox monorepo: @sandbox/AGENTS.md
