import { execFile } from "node:child_process";
import {
	mkdir,
	mkdtemp,
	readFile,
	rm,
	stat,
	writeFile,
} from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
	generateProjectData,
	getProjectNames,
	readShowcaseFile,
	writeIfChanged,
} from "../generate-project-data.ts";

const execFileAsync = promisify(execFile);
const scriptPath = path.join(
	import.meta.dirname,
	"..",
	"generate-project-data.ts",
);

const validShowcase = (overrides: Record<string, unknown> = {}) => ({
	title: "Project",
	description: "A project",
	githubAddress: "https://github.com/example/project",
	ready: true,
	...overrides,
});

let tmpDir: string;
let projectsDir: string;
let outputFile: string;

beforeEach(async () => {
	tmpDir = await mkdtemp(path.join(os.tmpdir(), "gen-project-data-"));
	projectsDir = path.join(tmpDir, "projects");
	outputFile = path.join(tmpDir, "generated", "project-data.json");
	await mkdir(projectsDir);
});

afterEach(async () => {
	await rm(tmpDir, { recursive: true, force: true });
});

/** Creates `<projectsDir>/<name>/` and, unless `contents` is undefined, its showcase.json. */
const addProject = async (name: string, contents?: unknown) => {
	const projectDir = path.join(projectsDir, name);
	await mkdir(projectDir, { recursive: true });
	if (contents === undefined) return;
	await writeFile(
		path.join(projectDir, "showcase.json"),
		typeof contents === "string" ? contents : JSON.stringify(contents),
	);
};

const fileExists = (filePath: string) =>
	stat(filePath).then(
		() => true,
		() => false,
	);

describe("getProjectNames", () => {
	it("returns only folders, sorted, skipping dot-folders and files", async () => {
		await addProject("zeta");
		await addProject("alpha");
		await addProject(".hidden");
		await writeFile(path.join(projectsDir, ".gitkeep"), "");
		await writeFile(path.join(projectsDir, "notes.txt"), "");

		expect(await getProjectNames(projectsDir)).toEqual(["alpha", "zeta"]);
	});
});

describe("readShowcaseFile", () => {
	it("reports a missing showcase.json with the project name", async () => {
		await addProject("demo");

		await expect(readShowcaseFile(projectsDir, "demo")).rejects.toThrow(
			"demo: missing showcase.json",
		);
	});

	it("reports invalid JSON with the project name", async () => {
		await addProject("demo", "{ not json");

		await expect(readShowcaseFile(projectsDir, "demo")).rejects.toThrow(
			"demo: invalid JSON in showcase.json",
		);
	});

	it("lists schema issues by field path", async () => {
		const { githubAddress: _, ...withoutGithub } = validShowcase();
		await addProject("demo", withoutGithub);

		await expect(readShowcaseFile(projectsDir, "demo")).rejects.toThrow(
			"- githubAddress:",
		);
	});

	it("uses (root) for issues with no field path", async () => {
		await addProject("demo", []);

		await expect(readShowcaseFile(projectsDir, "demo")).rejects.toThrow(
			"- (root):",
		);
	});

	it("re-throws non-ENOENT read errors instead of reporting them as missing", async () => {
		await mkdir(path.join(projectsDir, "demo", "showcase.json"), {
			recursive: true,
		});

		const error = await readShowcaseFile(projectsDir, "demo").catch(
			(e: NodeJS.ErrnoException) => e,
		);
		expect(error).toBeInstanceOf(Error);
		expect((error as NodeJS.ErrnoException).code).toBe("EISDIR");
		expect((error as Error).message).not.toContain("missing showcase.json");
	});
});

describe("generateProjectData", () => {
	it("outputs only ready projects, sorted, without `ready`, with correct counts", async () => {
		await addProject("charlie", validShowcase({ title: "Charlie" }));
		await addProject("alpha", validShowcase({ title: "Alpha" }));
		await addProject("bravo", validShowcase({ title: "Bravo", ready: false }));

		const result = await generateProjectData({ projectsDir, outputFile });

		expect(result).toEqual({ readyCount: 2, totalCount: 3, didWrite: true });
		const output = JSON.parse(await readFile(outputFile, "utf8"));
		expect(output.map((p: { title: string }) => p.title)).toEqual([
			"Alpha",
			"Charlie",
		]);
		for (const project of output) {
			expect(project).not.toHaveProperty("ready");
		}
	});

	it("throws one error naming every broken project and writes nothing", async () => {
		await addProject("good", validShowcase());
		await addProject("no-file");
		await addProject("bad-json", "{");

		const error = await generateProjectData({ projectsDir, outputFile }).catch(
			(e: Error) => e,
		);

		expect(error).toBeInstanceOf(Error);
		const { message } = error as Error;
		expect(message).toContain("2 project(s) with errors");
		expect(message).toContain("no-file: missing showcase.json");
		expect(message).toContain("bad-json: invalid JSON in showcase.json");
		expect(await fileExists(outputFile)).toBe(false);
	});

	it("writes exactly [] when there are no projects", async () => {
		const result = await generateProjectData({ projectsDir, outputFile });

		expect(result).toEqual({ readyCount: 0, totalCount: 0, didWrite: true });
		expect(await readFile(outputFile, "utf8")).toBe("[]\n");
	});

	it("writes tab-indented JSON with a trailing newline", async () => {
		await addProject("alpha", validShowcase());

		await generateProjectData({ projectsDir, outputFile });

		const contents = await readFile(outputFile, "utf8");
		expect(contents).toBe(
			`${JSON.stringify([validShowcase({ ready: undefined })], null, "\t")}\n`,
		);
		expect(contents).toMatch(/^\[\n\t\{\n\t\t"title"/);
		expect(contents.endsWith("]\n")).toBe(true);
	});

	it("is deterministic and skips rewriting unchanged output", async () => {
		await addProject("alpha", validShowcase({ title: "Alpha" }));
		await addProject("bravo", validShowcase({ title: "Bravo" }));

		const first = await generateProjectData({ projectsDir, outputFile });
		const firstContents = await readFile(outputFile);
		const firstMtime = (await stat(outputFile)).mtimeMs;

		const second = await generateProjectData({ projectsDir, outputFile });
		const secondContents = await readFile(outputFile);

		expect(first.didWrite).toBe(true);
		expect(second.didWrite).toBe(false);
		expect(secondContents.equals(firstContents)).toBe(true);
		expect((await stat(outputFile)).mtimeMs).toBe(firstMtime);
	});
});

describe("writeIfChanged", () => {
	it("creates a missing output folder", async () => {
		const nestedFile = path.join(tmpDir, "does", "not", "exist", "out.json");

		expect(await writeIfChanged(nestedFile, "[]\n")).toBe(true);
		expect(await readFile(nestedFile, "utf8")).toBe("[]\n");
	});
});

describe("CLI", () => {
	type ExecResult = { code: number; stdout: string; stderr: string };

	const runCli = async (args: string[]): Promise<ExecResult> => {
		try {
			const { stdout, stderr } = await execFileAsync(process.execPath, [
				scriptPath,
				...args,
			]);
			return { code: 0, stdout, stderr };
		} catch (error) {
			const { code, stdout, stderr } = error as ExecResult;
			return { code, stdout, stderr };
		}
	};

	it("exits 0, prints the summary and writes the file for valid projects", async () => {
		await addProject("alpha", validShowcase());
		await addProject("bravo", validShowcase());
		await addProject("charlie", validShowcase({ ready: false }));

		const { code, stdout } = await runCli([
			"--projects-dir",
			projectsDir,
			"--output-file",
			outputFile,
		]);

		expect(code).toBe(0);
		expect(stdout).toContain("2 of 3 project(s) ready");
		expect(await fileExists(outputFile)).toBe(true);
	});

	it("exits 1, names every broken project on stderr and writes nothing", async () => {
		await addProject("good", validShowcase());
		await addProject("broken-one");
		await addProject("broken-two", { title: "No other fields" });

		const { code, stderr } = await runCli([
			"--projects-dir",
			projectsDir,
			"--output-file",
			outputFile,
		]);

		expect(code).toBe(1);
		expect(stderr).toContain("broken-one: missing showcase.json");
		expect(stderr).toContain("broken-two: invalid showcase.json");
		expect(await fileExists(outputFile)).toBe(false);
	});

	it("exits 1 with a readable message when the projects folder is missing", async () => {
		const missingDir = path.join(tmpDir, "does-not-exist");

		const { code, stderr } = await runCli([
			"--projects-dir",
			missingDir,
			"--output-file",
			outputFile,
		]);

		expect(code).toBe(1);
		expect(stderr).toContain("ENOENT");
		expect(stderr).toContain(missingDir);
		expect(stderr).not.toMatch(/^\s+at /m);
		expect(await fileExists(outputFile)).toBe(false);
	});
});
