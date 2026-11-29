import { screen } from "@testing-library/react";
import { renderWithRouter } from "@tests/utils/render-with-router";
import { IoHomeSharp } from "react-icons/io5";
import { describe, expect, it } from "vitest";
import type { NavItemProps } from "../../../../lib/types/nav-item-props";
import { NavItem } from "../nav-item";

const LOCK_ALT = "You need to be signed in to view this link";

const internalItem: NavItemProps = {
	appUrl: { internalUrl: "/about" },
	text: "About",
	icon: IoHomeSharp,
	iconAlt: "About icon",
};

const externalItem: NavItemProps = {
	appUrl: {
		externalUrl: "https://example.com/newsletter",
		externalLinkAlt: "Opens in a new tab",
	},
	text: "Newsletter",
	icon: IoHomeSharp,
	iconAlt: "Newsletter icon",
};

const renderNavItem = (props: NavItemProps) =>
	renderWithRouter(<NavItem {...props} />);

describe("NavItem", () => {
	describe("with an internalUrl", () => {
		it("renders a router link to the internal URL", async () => {
			renderNavItem(internalItem);

			const link = await screen.findByRole("link", { name: /About/ });
			expect(link).toHaveAttribute("href", "/about");
			expect(link).not.toHaveAttribute("target");
		});

		it("doesn't render the external-link icon", async () => {
			renderNavItem(internalItem);
			await screen.findByRole("link");

			expect(screen.queryByTitle("Opens in a new tab")).not.toBeInTheDocument();
		});
	});

	describe("with an externalUrl", () => {
		it("renders an <a> that opens in a new tab", async () => {
			renderNavItem(externalItem);

			const link = await screen.findByRole("link", { name: /Newsletter/ });
			expect(link).toHaveAttribute("href", "https://example.com/newsletter");
			expect(link).toHaveAttribute("target", "_blank");
			expect(link).toHaveAttribute("rel", "noopener noreferrer");
		});

		it("renders the external-link icon with externalLinkAlt", async () => {
			renderNavItem(externalItem);

			expect(
				await screen.findByTitle("Opens in a new tab"),
			).toBeInTheDocument();
		});
	});

	describe.each([
		["internal", internalItem],
		["external", externalItem],
	])("as an %s link", (_, item) => {
		it("renders the main icon when icon is set", async () => {
			renderNavItem(item);

			expect(await screen.findByTitle(item.iconAlt)).toBeInTheDocument();
		});

		it("doesn't render the main icon when icon isn't set", async () => {
			// `icon` is required by the type, but the component guards against
			// it being missing at runtime.
			renderNavItem({ ...item, icon: undefined as never });
			await screen.findByRole("link");

			expect(screen.queryByTitle(item.iconAlt)).not.toBeInTheDocument();
		});

		it("renders the lock icon when isProtectedLink is true", async () => {
			renderNavItem({ ...item, isProtectedLink: true });

			expect(await screen.findByTitle(LOCK_ALT)).toBeInTheDocument();
		});

		it.each([
			["false", false],
			["missing", undefined],
		])("doesn't render the lock icon when isProtectedLink is %s", async (_, isProtectedLink) => {
			renderNavItem({ ...item, isProtectedLink });
			await screen.findByRole("link");

			expect(screen.queryByTitle(LOCK_ALT)).not.toBeInTheDocument();
		});
	});
});
