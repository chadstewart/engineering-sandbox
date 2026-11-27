import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithRouter } from "@tests/utils/render-with-router";
import { describe, expect, it } from "vitest";
import MobileHeader from "../mobile-header";

const openMenuButton = () =>
	screen.findByRole("button", { name: "Main Menu open / close button" });

describe("MobileHeader", () => {
	it("starts with the menu sheet closed", async () => {
		renderWithRouter(<MobileHeader />);

		expect(await openMenuButton()).toHaveAttribute("aria-expanded", "false");
		expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
		expect(
			screen.queryByRole("navigation", { name: "Main Nav" }),
		).not.toBeInTheDocument();
	});

	it("opens the sheet and shows the main nav when the menu button is clicked", async () => {
		const user = userEvent.setup();
		renderWithRouter(<MobileHeader />);

		await user.click(await openMenuButton());

		expect(screen.getByRole("dialog")).toBeInTheDocument();
		expect(
			screen.getByRole("navigation", { name: "Main Nav" }),
		).toBeInTheDocument();
		expect(screen.getByRole("link", { name: /About/ })).toHaveAttribute(
			"href",
			"/about",
		);
	});

	it("hides the nav again when the sheet is closed", async () => {
		const user = userEvent.setup();
		renderWithRouter(<MobileHeader />);
		await user.click(await openMenuButton());

		await user.click(screen.getByRole("button", { name: "Close" }));

		await waitFor(() => {
			expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
		});
		expect(
			screen.queryByRole("navigation", { name: "Main Nav" }),
		).not.toBeInTheDocument();
	});
});
