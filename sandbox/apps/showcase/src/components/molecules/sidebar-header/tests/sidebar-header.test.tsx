import { screen } from "@testing-library/react";
import { renderWithRouter } from "@tests/utils/render-with-router";
import { describe, expect, it } from "vitest";
import { SidebarHeader } from "../sidebar-header";

describe("SidebarHeader", () => {
	it("renders the logo as a link to / inside a header", async () => {
		renderWithRouter(<SidebarHeader />);

		const heading = await screen.findByRole("heading", {
			name: "The Engineering Sandbox",
		});
		expect(heading.closest("a")).toHaveAttribute("href", "/");
		expect(heading.closest("header")).toBeInTheDocument();
	});
});
