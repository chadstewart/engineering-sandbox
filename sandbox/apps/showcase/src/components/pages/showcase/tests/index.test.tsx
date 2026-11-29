import type { projectDataSchemaType } from "@engineering-sandbox/project-data/project-data-types";
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { handleProjectData } from "../../../../services/handle-project-data";
import { ShowcasePage } from "..";

vi.mock("../../../../services/handle-project-data", () => ({
	handleProjectData: vi.fn(),
}));

const projects: projectDataSchemaType = [
	{
		id: 0,
		title: "Weather App",
		description: "A small weather dashboard.",
		githubAddress: "https://github.com/example/weather-app",
	},
	{
		id: 1,
		title: "Todo List",
		description: "A todo list with offline sync.",
		githubAddress: "https://github.com/example/todo-list",
	},
];

const cards = () => screen.queryAllByTitle(/^GitHub repo for /);

describe("ShowcasePage", () => {
	beforeEach(() => {
		vi.mocked(handleProjectData).mockReset();
	});

	it("renders one card per project from the data service", () => {
		vi.mocked(handleProjectData).mockReturnValue(projects);

		render(<ShowcasePage />);

		expect(cards()).toHaveLength(2);
		expect(screen.getByText("Weather App")).toBeInTheDocument();
		expect(screen.getByText("Todo List")).toBeInTheDocument();
	});

	it("renders no cards without crashing when the data service returns []", () => {
		vi.mocked(handleProjectData).mockReturnValue([]);

		render(<ShowcasePage />);

		expect(cards()).toHaveLength(0);
	});
});
