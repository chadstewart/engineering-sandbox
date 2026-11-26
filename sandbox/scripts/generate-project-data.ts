import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";
import {
	projectDataSchema,
	type projectDataSchemaBaseType,
	showcaseSchema,
} from "@engineering-sandbox/project-data/project-data-types";

const SHOWCASE_FILE_NAME = "showcase.json";

const sandboxRoot = path.resolve(import.meta.dirname, "..");
const defaultProjectsDir = path.join(sandboxRoot, "apps/projects");
const defaultOutputFile = path.join(
	sandboxRoot,
	"packages/project-data/generated/project-data.json",
);

export const getProjectNames = async (projectsDir: string) => {
	const entries = await readdir(projectsDir, { withFileTypes: true });

	return entries
		.filter((entry) => entry.isDirectory() && !entry.name.startsWith("."))
		.map((entry) => entry.name)
		.sort();
};

export const readShowcaseFile = async (
	projectsDir: string,
	projectName: string,
) => {
	const showcaseFilePath = path.join(
		projectsDir,
		projectName,
		SHOWCASE_FILE_NAME,
	);

	let fileContents: string;
	try {
		fileContents = await readFile(showcaseFilePath, "utf8");
	} catch (error) {
		if ((error as NodeJS.ErrnoException).code === "ENOENT") {
			throw new Error(`${projectName}: missing ${SHOWCASE_FILE_NAME}`);
		}
		throw error;
	}

	let json: unknown;
	try {
		json = JSON.parse(fileContents);
	} catch (error) {
		throw new Error(
			`${projectName}: invalid JSON in ${SHOWCASE_FILE_NAME}\n  ${(error as Error).message}`,
		);
	}

	const result = showcaseSchema.safeParse(json);
	if (!result.success) {
		const issues = result.error.issues
			.map(
				(issue) => `  - ${issue.path.join(".") || "(root)"}: ${issue.message}`,
			)
			.join("\n");
		throw new Error(`${projectName}: invalid ${SHOWCASE_FILE_NAME}\n${issues}`);
	}

	return result.data;
};

export const writeIfChanged = async (filePath: string, contents: string) => {
	const existingContents = await readFile(filePath, "utf8").catch(() => null);
	if (existingContents === contents) return false;

	await mkdir(path.dirname(filePath), { recursive: true });
	await writeFile(filePath, contents);
	return true;
};

export type GenerateProjectDataOptions = {
	projectsDir: string;
	outputFile: string;
};

export type GenerateProjectDataResult = {
	readyCount: number;
	totalCount: number;
	didWrite: boolean;
};

/**
 * Reads every project's showcase.json and writes the ready ones to
 * `outputFile`. Throws a single Error listing every broken project, in which
 * case nothing is written.
 */
export const generateProjectData = async ({
	projectsDir,
	outputFile,
}: GenerateProjectDataOptions): Promise<GenerateProjectDataResult> => {
	const projectNames = await getProjectNames(projectsDir);

	const errors: string[] = [];
	const readyProjects: projectDataSchemaBaseType[] = [];

	for (const projectName of projectNames) {
		try {
			const { ready, ...projectData } = await readShowcaseFile(
				projectsDir,
				projectName,
			);
			if (ready) readyProjects.push(projectData);
		} catch (error) {
			errors.push((error as Error).message);
		}
	}

	if (errors.length > 0) {
		throw new Error(
			`Failed to generate project data (${errors.length} project(s) with errors):\n\n${errors.join("\n\n")}`,
		);
	}

	const projectData = projectDataSchema.parse(readyProjects);
	const didWrite = await writeIfChanged(
		outputFile,
		`${JSON.stringify(projectData, null, "\t")}\n`,
	);

	return {
		readyCount: readyProjects.length,
		totalCount: projectNames.length,
		didWrite,
	};
};

// Only run the CLI when this file is executed directly (not when imported by tests).
if (import.meta.main) {
	const { values } = parseArgs({
		options: {
			"projects-dir": { type: "string" },
			"output-file": { type: "string" },
		},
	});
	const outputFile = values["output-file"] ?? defaultOutputFile;

	try {
		const { readyCount, totalCount, didWrite } = await generateProjectData({
			projectsDir: values["projects-dir"] ?? defaultProjectsDir,
			outputFile,
		});
		console.log(
			`${readyCount} of ${totalCount} project(s) ready. ${didWrite ? "Wrote" : "No changes to"} ${path.relative(sandboxRoot, outputFile)}`,
		);
	} catch (error) {
		// Set exitCode instead of calling process.exit so stderr fully flushes
		// before the process ends; CI relies on the non-zero exit code.
		console.error((error as Error).message);
		process.exitCode = 1;
	}
}
