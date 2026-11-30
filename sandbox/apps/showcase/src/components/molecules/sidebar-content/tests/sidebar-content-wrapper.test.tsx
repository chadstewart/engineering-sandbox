import { screen, within } from "@testing-library/react";
import { renderWithRouter } from "@tests/utils/render-with-router";
import { describe, expect, it } from "vitest";
import { SidebarContentWrapper } from "../sidebar-content-wrapper";

describe("SidebarContentWrapper", () => {
	it("renders the app's main nav items", async () => {
		renderWithRouter(<SidebarContentWrapper />);

		const nav = await screen.findByRole("navigation", { name: "Main Nav" });
		expect(within(nav).getAllByRole("listitem")).toHaveLength(4);
		expect(within(nav).getByRole("link", { name: /Home/ })).toHaveAttribute(
			"href",
			"/",
		);
		expect(within(nav).getByRole("link", { name: /About/ })).toHaveAttribute(
			"href",
			"/about",
		);
		expect(within(nav).getByRole("link", { name: /Showcase/ })).toHaveAttribute(
			"href",
			"/showcase",
		);
		expect(
			within(nav).getByRole("link", { name: /Newsletter/ }),
		).toHaveAttribute("href", "https://theengineeringsandbox.substack.com");
	});
});
