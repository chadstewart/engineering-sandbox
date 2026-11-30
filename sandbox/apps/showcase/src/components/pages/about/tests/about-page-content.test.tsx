import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AboutPageContent } from "../about-page-content";

describe("AboutPageContent", () => {
	it("introduces the Engineering Sandbox", () => {
		render(<AboutPageContent />);

		expect(
			screen.getByText("This is the Engineering Sandbox"),
		).toBeInTheDocument();
	});

	it.each([
		["GitHub Repo", "https://www.github.com/chadstewart/engineering-sandbox"],
		["Chad's LinkedIn", "https://www.linkedin.com/in/ChadRStewart"],
		["Chad's Twitter / X", "https://www.twitter.com/Chad_R_Stewart"],
	])("links to %s in a new tab", (name, href) => {
		render(<AboutPageContent />);

		const link = screen.getByRole("link", { name: new RegExp(name) });
		expect(link).toHaveAttribute("href", href);
		expect(link).toHaveAttribute("target", "_blank");
		expect(link).toHaveAttribute("rel", "noopener noreferrer");
	});

	it("renders only the three external links", () => {
		render(<AboutPageContent />);

		expect(screen.getAllByRole("link")).toHaveLength(3);
	});
});
