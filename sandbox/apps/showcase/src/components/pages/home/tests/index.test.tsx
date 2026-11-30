import { screen } from "@testing-library/react";
import { renderWithRouter } from "@tests/utils/render-with-router";
import { afterEach, describe, expect, it } from "vitest";
import { HomePage } from "..";

describe("HomePage", () => {
	const originalTitle = document.title;

	afterEach(() => {
		document.title = originalTitle;
	});

	it("sets the document title and renders the home page content", async () => {
		renderWithRouter(<HomePage />);

		expect(
			await screen.findByRole("heading", { name: "Hello world!" }),
		).toBeInTheDocument();
		expect(document.title).toBe("The Engineering Sandbox | Home");
	});
});
