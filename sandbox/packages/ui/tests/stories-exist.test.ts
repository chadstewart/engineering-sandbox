import {
	existsSync,
	mkdirSync,
	mkdtempSync,
	readdirSync,
	rmSync,
	writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";

const componentsDir = path.resolve(import.meta.dirname, "../src/components");

const storyFile = /\.stories\.tsx$/;
const componentFile = /\.tsx?$/;

/**
 * Lists the component files in `dir` that have no
 * `stories/<name>.stories.tsx` beside them. Only checks that the files exist.
 * It never imports the stories.
 */
function findComponentsWithoutStories(dir: string): string[] {
	return readdirSync(dir, { withFileTypes: true })
		.filter((entry) => entry.isFile())
		.map((entry) => entry.name)
		.filter((file) => componentFile.test(file) && !storyFile.test(file))
		.filter(
			(file) =>
				!existsSync(
					path.join(
						dir,
						"stories",
						file.replace(componentFile, ".stories.tsx"),
					),
				),
		)
		.sort();
}

describe("findComponentsWithoutStories", () => {
	let tempDir: string | undefined;

	afterEach(() => {
		if (tempDir) rmSync(tempDir, { recursive: true, force: true });
		tempDir = undefined;
	});

	const makeDir = (files: string[]) => {
		tempDir = mkdtempSync(path.join(tmpdir(), "ui-stories-"));
		mkdirSync(path.join(tempDir, "stories"));
		for (const file of files) writeFileSync(path.join(tempDir, file), "");
		return tempDir;
	};

	it("returns nothing when every component has a story", () => {
		const dir = makeDir(["button.tsx", "stories/button.stories.tsx"]);
		expect(findComponentsWithoutStories(dir)).toEqual([]);
	});

	it("names the components that have no story", () => {
		const dir = makeDir([
			"button.tsx",
			"stories/button.stories.tsx",
			"dialog.tsx",
			"tooltip.tsx",
		]);
		expect(findComponentsWithoutStories(dir)).toEqual([
			"dialog.tsx",
			"tooltip.tsx",
		]);
	});

	it("doesn't count a story next to the component", () => {
		const dir = makeDir(["button.tsx", "button.stories.tsx"]);
		expect(findComponentsWithoutStories(dir)).toEqual(["button.tsx"]);
	});
});

describe("ui components", () => {
	it("each have a story in the stories folder", () => {
		const missing = findComponentsWithoutStories(componentsDir);

		expect(
			missing,
			`Add a story in src/components/stories/ for each of these components: ${missing.join(", ")}`,
		).toEqual([]);
	});
});
