import { configDefaults } from "vitest/config";

export const sharedConfig = {
	test: {
		// Keeps compiled copies of tests in build output from running twice.
		exclude: [...configDefaults.exclude, "**/dist/**"],
		reporters: ["default", "blob"],
		outputFile: {
			blob: "coverage/blob/report.json",
		},
		coverage: {
			provider: "istanbul" as const,
			enabled: true,
		},
	},
};
