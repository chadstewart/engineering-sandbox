/**
 * Standalone Vitest config for the tests in `scripts/`.
 *
 * These tests are intentionally kept OUT of the main test suite: they do not
 * run from `pnpm test`, `pnpm test-report` or `turbo run test`, and they do
 * not appear in the merged coverage report. Run them explicitly with
 * `pnpm test:scripts` (or `pnpm test:scripts:coverage`).
 *
 * This config deliberately does not use the shared `sharedConfig`, so no blob
 * report is written for `merge-blob-reports.ts` to pick up.
 *
 * Two changes would break this separation:
 * - Adding `scripts` to `pnpm-workspace.yaml` (turbo would treat it as a
 *   package and run its `test` script, if it ever got one).
 * - Adding a `vitest.config.ts` at the `sandbox/` root (running `vitest` from
 *   the root would then pick up `scripts/**\/*.test.ts`).
 *
 * Any root config like that must also exclude `**\/3rd-party-apps/**`. Apps in
 * `apps/3rd-party-apps/` are tools the project uses, not code it owns, so
 * their tests must never run in the suite or appear in coverage.
 */
import { defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		root: import.meta.dirname,
		include: ["**/*.test.ts"],
		reporters: ["default"],
		coverage: {
			provider: "istanbul",
			reportsDirectory: "coverage",
		},
	},
});
