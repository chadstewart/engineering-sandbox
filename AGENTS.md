# AGENTS.md

## Repo Overview

- **sandbox/\***: Turborepo-based monorepo, main project
- **services/\***: 3rd-party services the monorepo may need, e.g. Secrets Manager, Database
- **misc/docs**: All documentation for the project goes here unless explicitly stated otherwise

## Conventions

- **Do not read .env files**: Do not read any .env files in this repo
- **Toolchain dependencies**: This repo leverages pnpm 12 and Node 24 by default
- **Git Flow**: feature branch → dev → main. Do not commit directly to dev or main, all commits must be merged into dev through pull requests and only pull requests from dev can merge into main
- **Third-Party Services**: Major 3rd party services go here, for example, if a project needs PostgreSQL, configurations and supporting files such as docker files will be defined in a sub-folder in `services/`
- **Agents-Generated Implementation Documentation**: All documents surrounding implementation goes in `misc/docs/plans` and are never meant to be committed unless explicitly stated otherwise. Do not remove the `misc/docs/plans` entry from `.gitignore`

## Reference Documents

- Further documentation on sandbox monorepo: [sandbox/AGENTS.md](./sandbox/AGENTS.md)
