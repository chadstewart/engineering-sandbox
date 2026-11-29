/**
 * Vitest preset for packages that render React components.
 *
 * To onboard a package:
 * 1. Add these dev dependencies, all with `catalog:testing` versions:
 *    `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/dom` and
 *    `@testing-library/user-event`. Don't add `@testing-library/jest-dom`;
 *    the shared setup file brings it.
 * 2. With no settings of its own, `vitest.config.ts` is one line:
 *    `export { reactConfig as default } from "@engineering-sandbox/vitest-config/react";`
 *    Otherwise, pass `reactConfig` to `mergeConfig` with the package's own
 *    settings. Arrays such as `setupFiles` and `coverage.exclude` are added to,
 *    not replaced.
 * 3. Add `"@engineering-sandbox/vitest-config/types/react"` to `types` in the
 *    tsconfig that type-checks the tests, for the jest-dom matcher types.
 */
import { fileURLToPath } from "node:url";
import { mergeConfig } from "vitest/config";
import { sharedConfig } from "./shared-configs.ts";

export const reactConfig = mergeConfig(sharedConfig, {
	test: {
		environment: "jsdom",
		// An absolute path, so it works from whichever package runs Vitest.
		setupFiles: [fileURLToPath(new URL("../setup/react.ts", import.meta.url))],
		coverage: {
			include: ["src/**/*.{ts,tsx}"],
			exclude: ["src/**/tests/**", "src/**/stories/**", "src/**/*.stories.tsx"],
		},
	},
});
