import { screen } from "@testing-library/react";
import { renderWithRouter } from "@tests/utils/render-with-router";
import { describe, expect, it } from "vitest";
import { Logo } from "../logo";

describe("Logo", () => {
	it("wraps the heading in a link to / when link is true", async () => {
		renderWithRouter(<Logo link />);

		const heading = await screen.findByRole("heading", {
			name: "The Engineering Sandbox",
		});
		expect(heading.closest("a")).toHaveAttribute("href", "/");
	});

	it.each([
		["false", false],
		["left out", undefined],
	])("renders a plain heading when link is %s", async (_, link) => {
		renderWithRouter(<Logo link={link} />);

		const heading = await screen.findByRole("heading", {
			name: "The Engineering Sandbox",
		});
		expect(heading.closest("a")).toBeNull();
		expect(screen.queryByRole("link")).not.toBeInTheDocument();
	});
});
