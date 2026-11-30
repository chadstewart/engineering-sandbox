import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { AboutPage } from "..";

describe("AboutPage", () => {
	const originalTitle = document.title;

	afterEach(() => {
		document.title = originalTitle;
	});

	it("sets the document title", () => {
		render(<AboutPage />);

		expect(document.title).toBe("The Engineering Sandbox | About");
	});

	it("renders the about page content", () => {
		render(<AboutPage />);

		expect(
			screen.getByText("This is the Engineering Sandbox"),
		).toBeInTheDocument();
	});
});
