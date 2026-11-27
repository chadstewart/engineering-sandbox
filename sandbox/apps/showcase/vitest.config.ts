import path from "node:path";
import { sharedConfig } from "@engineering-sandbox/vitest-config";
import { defineConfig, mergeConfig } from "vitest/config";
import viteConfig from "./vite.config";

export default mergeConfig(
	mergeConfig(viteConfig, sharedConfig),
	defineConfig({
		resolve: {
			alias: {
				// Shared test helpers. Only tests use this alias.
				"@tests": path.resolve(import.meta.dirname, "./tests"),
			},
		},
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
