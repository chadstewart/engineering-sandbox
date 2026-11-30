import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import NotFound from "..";

describe("NotFound", () => {
	const originalTitle = document.title;

	afterEach(() => {
		document.title = originalTitle;
	});

	it("sets the document title", () => {
		render(<NotFound />);

		expect(document.title).toBe("The Engineering Sandbox | 404 | Not Found");
	});

	it("renders the 404 message", () => {
		render(<NotFound />);

		expect(
			screen.getByText("404 | Well this isn't good..."),
		).toBeInTheDocument();
	});
});
