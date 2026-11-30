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
const skippedDirs = new Set(["stories", "tests"]);

/**
 * Walks `dir` and lists every component file (relative to `dir`) that has no
 * `stories/<name>.stories.tsx` beside it. Skips `stories` and `tests` folders.
 * Only checks that the files exist. It never imports the stories.
 */
function findComponentsWithoutStories(dir: string): string[] {
	const missing: string[] = [];

	const walk = (current: string) => {
		for (const entry of readdirSync(current, { withFileTypes: true })) {
			const entryPath = path.join(current, entry.name);

			if (entry.isDirectory()) {
				if (!skippedDirs.has(entry.name)) walk(entryPath);
				continue;
			}

			if (
				entry.isFile() &&
				componentFile.test(entry.name) &&
				!storyFile.test(entry.name) &&
				!existsSync(
					path.join(
						current,
						"stories",
						entry.name.replace(componentFile, ".stories.tsx"),
					),
				)
			) {
				missing.push(path.relative(dir, entryPath));
			}
		}
	};

	walk(dir);
	return missing.sort();
}

describe("findComponentsWithoutStories", () => {
	let tempDir: string | undefined;

	afterEach(() => {
		if (tempDir) rmSync(tempDir, { recursive: true, force: true });
		tempDir = undefined;
	});

	const makeDir = (files: string[]) => {
		tempDir = mkdtempSync(path.join(tmpdir(), "showcase-stories-"));
		for (const file of files) {
			const filePath = path.join(tempDir, file);
			mkdirSync(path.dirname(filePath), { recursive: true });
			writeFileSync(filePath, "");
		}
		return tempDir;
	};

	it("returns nothing when every component has a story", () => {
		const dir = makeDir([
			"atoms/button/button.tsx",
			"atoms/button/stories/button.stories.tsx",
			"pages/home/index.tsx",
			"pages/home/stories/index.stories.tsx",
		]);
		expect(findComponentsWithoutStories(dir)).toEqual([]);
	});

	it("names the nested components that have no story", () => {
		const dir = makeDir([
			"atoms/button/button.tsx",
			"atoms/button/stories/button.stories.tsx",
			"molecules/dialog/dialog.tsx",
			"pages/home/index.tsx",
			"pages/home/home-page-content.tsx",
			"pages/home/stories/home-page-content.stories.tsx",
		]);
		expect(findComponentsWithoutStories(dir)).toEqual([
			path.join("molecules", "dialog", "dialog.tsx"),
			path.join("pages", "home", "index.tsx"),
		]);
	});

	it("doesn't count a story next to the component", () => {
		const dir = makeDir([
			"atoms/button/button.tsx",
			"atoms/button/button.stories.tsx",
		]);
		expect(findComponentsWithoutStories(dir)).toEqual([
			path.join("atoms", "button", "button.tsx"),
		]);
	});

	it("ignores files in tests and stories folders", () => {
		const dir = makeDir([
			"atoms/button/button.tsx",
			"atoms/button/stories/button.stories.tsx",
			"atoms/button/stories/helpers.tsx",
			"atoms/button/tests/button.test.tsx",
		]);
		expect(findComponentsWithoutStories(dir)).toEqual([]);
	});
});

describe("showcase components", () => {
	it("each have a story in their stories folder", () => {
		const missing = findComponentsWithoutStories(componentsDir);

		expect(
			missing,
			`Add a story in a stories/ folder beside each of these components (paths relative to src/components): ${missing.join(", ")}`,
		).toEqual([]);
	});
});
