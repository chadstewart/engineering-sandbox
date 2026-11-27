import { Link, Outlet } from "@tanstack/react-router";
import { act, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderWithRouter } from "../render-with-router";

describe("renderWithRouter", () => {
	it("renders a component that uses <Link>", async () => {
		renderWithRouter(<Link to="/about">About</Link>);

		expect(await screen.findByRole("link", { name: "About" })).toHaveAttribute(
			"href",
			"/about",
		);
	});

	it("starts at the last initial entry and fills the outlet", async () => {
		const { router } = renderWithRouter(<Outlet />, {
			initialEntries: ["/showcase"],
			outlet: <p>Child content</p>,
		});

		expect(await screen.findByText("Child content")).toBeInTheDocument();
		expect(router.state.location.pathname).toBe("/showcase");
	});

	it("returns a router that tests can navigate with", async () => {
		const { router } = renderWithRouter(<Outlet />, {
			outlet: <p>Child content</p>,
		});
		await screen.findByText("Child content");

		await act(() => router.navigate({ to: "/about" }));

		expect(router.state.location.pathname).toBe("/about");
	});
});
