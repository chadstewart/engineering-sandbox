import jsonFileData from "@engineering-sandbox/project-data/project-data.json";
import {
	afterEach,
	beforeEach,
	describe,
	expect,
	it,
	type MockInstance,
	vi,
} from "vitest";
import {
	handleProjectData,
	PARSE_PROJECT_DATA_ERROR_MESSAGE,
	parseProjectData,
} from "../handle-project-data";

const validProjects = [
	{
		title: "Weather App",
		description: "A small weather dashboard.",
		githubAddress: "https://github.com/example/weather-app",
	},
	{
		title: "Todo List",
		subTitle: "Offline first",
		description: "A todo list with offline sync.",
		liveAddress: "https://todo.example.com",
		githubAddress: "https://github.com/example/todo-list",
	},
	{
		title: "Chat",
		description: "A realtime chat app.",
		githubAddress: "https://github.com/example/chat",
	},
];

describe("parseProjectData", () => {
	let consoleError: MockInstance<typeof console.error>;

	beforeEach(() => {
		consoleError = vi
			.spyOn(console, "error")
			.mockImplementation(() => undefined);
	});

	afterEach(() => {
		consoleError.mockRestore();
	});

	it("gives valid projects sequential ids starting at 0", () => {
		const result = parseProjectData(validProjects);

		expect(result.map((project) => project.id)).toEqual([0, 1, 2]);
		expect(result).toEqual(
			validProjects.map((project, id) => ({ ...project, id })),
		);
		expect(consoleError).not.toHaveBeenCalled();
	});

	it("starts ids at 0 again on every call", () => {
		parseProjectData(validProjects);

		expect(parseProjectData(validProjects)[0].id).toBe(0);
	});

	it("returns [] for an empty array", () => {
		expect(parseProjectData([])).toEqual([]);
		expect(consoleError).not.toHaveBeenCalled();
	});

	it.each([
		["a project with a missing field", [{ title: "No description" }]],
		[
			"a project with an invalid URL",
			[{ ...validProjects[0], githubAddress: "not a url" }],
		],
		["an object instead of an array", { title: "Weather App" }],
		["null", null],
	])("returns [] and logs once for %s", (_, input) => {
		expect(parseProjectData(input)).toEqual([]);

		expect(consoleError).toHaveBeenCalledOnce();
		expect(consoleError).toHaveBeenCalledWith(
			PARSE_PROJECT_DATA_ERROR_MESSAGE,
			expect.anything(),
		);
	});
});

describe("handleProjectData", () => {
	it("parses the generated project data without errors", () => {
		const consoleError = vi
			.spyOn(console, "error")
			.mockImplementation(() => undefined);

		const result = handleProjectData();

		expect(result).toHaveLength((jsonFileData as unknown[]).length);
		expect(consoleError).not.toHaveBeenCalled();
		consoleError.mockRestore();
	});
});
