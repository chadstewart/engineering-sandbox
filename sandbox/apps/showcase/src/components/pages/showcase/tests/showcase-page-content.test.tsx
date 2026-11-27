import type { projectDataSchemaType } from "@engineering-sandbox/project-data/project-data-types";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ShowcasePageContent } from "../showcase-page-content";

const makeProjects = (count: number): projectDataSchemaType =>
	Array.from({ length: count }, (_, id) => ({
		id,
		title: `Project ${id + 1}`,
		description: `Description ${id + 1}`,
		githubAddress: `https://github.com/example/project-${id + 1}`,
	}));

const cards = () => screen.queryAllByTitle(/^GitHub repo for /);

describe("ShowcasePageContent", () => {
	it.each([1, 3, 4])("renders %i cards for %i projects", (count) => {
		render(<ShowcasePageContent projectData={makeProjects(count)} />);

		expect(cards()).toHaveLength(count);
	});

	it("renders no cards for an empty list", () => {
		render(<ShowcasePageContent projectData={[]} />);

		expect(cards()).toHaveLength(0);
	});
});
