import path from "node:path";
import { reactConfig } from "@engineering-sandbox/vitest-config/react";
import { defineConfig, mergeConfig } from "vitest/config";
import viteConfig from "./vite.config";

export default mergeConfig(
	mergeConfig(viteConfig, reactConfig),
	defineConfig({
		resolve: {
			alias: {
				// Shared test helpers. Only tests use this alias.
				"@tests": path.resolve(import.meta.dirname, "./tests"),
			},
		},
		test: {
			setupFiles: ["./tests/setup.ts"],
			coverage: {
				exclude: ["src/lib/types/**", "src/main.tsx"],
			},
		},
	}),
);
