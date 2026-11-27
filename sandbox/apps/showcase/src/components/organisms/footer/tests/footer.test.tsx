import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Footer } from "../footer";

describe("Footer", () => {
	beforeEach(() => {
		vi.useFakeTimers({ toFake: ["Date"] });
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	it.each([
		2024, 2031,
	])("shows the current year (%i) in the copyright", (year) => {
		vi.setSystemTime(new Date(year, 5, 15));

		render(<Footer />);

		expect(
			screen.getByText(`© ${year} The Engineering Sandbox`),
		).toBeInTheDocument();
	});

	it("links to the GitHub repo in a new tab", () => {
		render(<Footer />);

		const link = screen
			.getByTitle("Engineering Sandbox GitHub Repo")
			.closest("a");
		expect(link).toHaveAttribute(
			"href",
			"https://www.github.com/chadstewart/engineering-sandbox",
		);
		expect(link).toHaveAttribute("target", "_blank");
		expect(link).toHaveAttribute("rel", "noopener noreferrer");
	});
});
