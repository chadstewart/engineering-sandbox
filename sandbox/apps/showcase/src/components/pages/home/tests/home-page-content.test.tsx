import { screen } from "@testing-library/react";
import { renderWithRouter } from "@tests/utils/render-with-router";
import { describe, expect, it } from "vitest";
import { HomePageContent } from "../home-page-content";

describe("HomePageContent", () => {
	it("renders the heading and a link to /", async () => {
		renderWithRouter(<HomePageContent />);

		expect(
			await screen.findByRole("heading", { name: "Hello world!" }),
		).toBeInTheDocument();
		expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
			"href",
			"/",
		);
	});

	it("marks the Home link active on /", async () => {
		renderWithRouter(<HomePageContent />);

		expect(await screen.findByRole("link", { name: "Home" })).toHaveClass(
			"active",
		);
	});
});
