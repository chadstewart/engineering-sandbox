import { screen, within } from "@testing-library/react";
import { renderWithRouter } from "@tests/utils/render-with-router";
import { IoHomeSharp } from "react-icons/io5";
import { RiGalleryView } from "react-icons/ri";
import { describe, expect, it } from "vitest";
import type { NavItemProps } from "../../../../lib/types/nav-item-props";
import { SidebarContent } from "../sidebar-content";

const navItems: NavItemProps[] = [
	{
		id: 1,
		appUrl: { internalUrl: "/" },
		text: "Home",
		icon: IoHomeSharp,
		iconAlt: "Home icon",
	},
	{
		id: 2,
		appUrl: { internalUrl: "/showcase" },
		text: "Showcase",
		icon: RiGalleryView,
		iconAlt: "Showcase icon",
	},
];

describe("SidebarContent", () => {
	it("renders the given nav items in the main nav", async () => {
		renderWithRouter(<SidebarContent navItems={navItems} />);

		const nav = await screen.findByRole("navigation", { name: "Main Nav" });
		expect(within(nav).getAllByRole("listitem")).toHaveLength(2);
		expect(within(nav).getByRole("link", { name: /Home/ })).toHaveAttribute(
			"href",
			"/",
		);
		expect(within(nav).getByRole("link", { name: /Showcase/ })).toHaveAttribute(
			"href",
			"/showcase",
		);
	});

	it("renders an empty nav when there are no items", async () => {
		renderWithRouter(<SidebarContent navItems={[]} />);

		const nav = await screen.findByRole("navigation", { name: "Main Nav" });
		expect(within(nav).queryAllByRole("listitem")).toHaveLength(0);
	});
});
