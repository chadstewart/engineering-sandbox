import { screen, within } from "@testing-library/react";
import { renderWithRouter } from "@tests/utils/render-with-router";
import { describe, expect, it } from "vitest";
import Sidebar from "../sidebar";

describe("Sidebar", () => {
	it("renders the linked logo and the main nav inside an aside", async () => {
		renderWithRouter(<Sidebar />);

		const aside = await screen.findByRole("complementary");
		const heading = within(aside).getByRole("heading", {
			name: "The Engineering Sandbox",
		});
		expect(heading.closest("a")).toHaveAttribute("href", "/");
		expect(
			within(aside).getByRole("navigation", { name: "Main Nav" }),
		).toBeInTheDocument();
		expect(within(aside).getByRole("link", { name: /About/ })).toHaveAttribute(
			"href",
			"/about",
		);
	});
});
