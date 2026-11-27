import { configDefaults } from "vitest/config";

export const sharedConfig = {
	test: {
		// `dist/` keeps compiled copies of tests in build output from running
		// twice. `3rd-party-apps/` holds tools the project uses but doesn't own,
		// so their tests must never run as part of this suite.
		exclude: [...configDefaults.exclude, "**/dist/**", "**/3rd-party-apps/**"],
		reporters: ["default", "blob"],
		outputFile: {
			blob: "coverage/blob/report.json",
		},
		coverage: {
			provider: "istanbul" as const,
			enabled: true,
			exclude: ["**/3rd-party-apps/**"],
		},
	},
};
