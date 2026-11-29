import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithRouter } from "@tests/utils/render-with-router";
import { IoHomeSharp } from "react-icons/io5";
import { RiGalleryView } from "react-icons/ri";
import {
	afterEach,
	beforeEach,
	describe,
	expect,
	it,
	type MockInstance,
	vi,
} from "vitest";
import type { NavItemProps } from "../../../../lib/types/nav-item-props";
import { Nav } from "../nav";

const makeChildren = (count: number) =>
	Array.from({ length: count }, (_, index) => ({
		appUrl: { internalUrl: `/projects/${index + 1}` as "/" },
		text: `Project ${index + 1}`,
		icon: RiGalleryView,
		iconAlt: `Project ${index + 1} icon`,
	}));

const linkItem: NavItemProps = {
	id: 1,
	appUrl: { internalUrl: "/" },
	text: "Home",
	icon: IoHomeSharp,
	iconAlt: "Home icon",
};

const dropdownItem = (childCount: number): NavItemProps => ({
	id: 2,
	appUrl: { internalUrl: "/projects" as "/" },
	text: "Projects",
	icon: RiGalleryView,
	iconAlt: "Projects icon",
	children: makeChildren(childCount),
});

describe("Nav", () => {
	let consoleError: MockInstance<typeof console.error>;

	beforeEach(() => {
		consoleError = vi
			.spyOn(console, "error")
			.mockImplementation(() => undefined);
	});

	afterEach(() => {
		consoleError.mockRestore();
	});

	it("renders an item without children as a NavItem link", async () => {
		renderWithRouter(<Nav navItems={[linkItem]} />);

		const nav = await screen.findByRole("navigation", { name: "Main Nav" });
		expect(within(nav).getByRole("link", { name: /Home/ })).toHaveAttribute(
			"href",
			"/",
		);
		expect(within(nav).queryByRole("button")).not.toBeInTheDocument();
	});

	it("renders an item with children as a closed accordion", async () => {
		renderWithRouter(<Nav navItems={[dropdownItem(2)]} />);

		const trigger = await screen.findByRole("button", { name: /Projects/ });
		expect(trigger).toHaveAttribute("aria-expanded", "false");
		expect(
			screen.queryByRole("link", { name: /Project 1/ }),
		).not.toBeInTheDocument();
	});

	it("shows the children when the accordion is opened", async () => {
		const user = userEvent.setup();
		renderWithRouter(<Nav navItems={[dropdownItem(2)]} />);

		await user.click(await screen.findByRole("button", { name: /Projects/ }));

		expect(screen.getByRole("button", { name: /Projects/ })).toHaveAttribute(
			"aria-expanded",
			"true",
		);
		expect(screen.getByRole("link", { name: /Project 1/ })).toHaveAttribute(
			"href",
			"/projects/1",
		);
		expect(screen.getByRole("link", { name: /Project 2/ })).toBeInTheDocument();
	});

	it("hides the children again when the accordion is closed", async () => {
		const user = userEvent.setup();
		renderWithRouter(<Nav navItems={[dropdownItem(2)]} />);
		const trigger = await screen.findByRole("button", { name: /Projects/ });

		await user.click(trigger);
		await user.click(trigger);

		expect(trigger).toHaveAttribute("aria-expanded", "false");
		expect(
			screen.queryByRole("link", { name: /Project 1/ }),
		).not.toBeInTheDocument();
	});

	it.each([
		1, 2, 3,
	])("gives every child except the last a bottom border (%i children)", async (childCount) => {
		const user = userEvent.setup();
		renderWithRouter(<Nav navItems={[dropdownItem(childCount)]} />);

		await user.click(await screen.findByRole("button", { name: /Projects/ }));

		const wrappers = screen
			.getAllByRole("link", { name: /Project \d/ })
			.map((link) => link.parentElement);
		expect(wrappers).toHaveLength(childCount);
		wrappers.forEach((wrapper, index) => {
			if (index < childCount - 1) {
				expect(wrapper).toHaveClass("border-b");
			} else {
				expect(wrapper).not.toHaveClass("border-b");
			}
		});
	});

	it("renders links and dropdowns together without key collisions", async () => {
		const user = userEvent.setup();
		renderWithRouter(
			<Nav
				navItems={[
					linkItem,
					dropdownItem(3),
					{
						...linkItem,
						id: 3,
						text: "About",
						appUrl: { internalUrl: "/about" },
					},
				]}
			/>,
		);

		await user.click(await screen.findByRole("button", { name: /Projects/ }));

		expect(screen.getAllByRole("listitem")).toHaveLength(3);
		expect(consoleError).not.toHaveBeenCalled();
	});
});
