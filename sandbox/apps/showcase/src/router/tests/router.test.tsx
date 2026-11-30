import type { projectDataSchemaType } from "@engineering-sandbox/project-data/project-data-types";
import { createMemoryHistory, RouterProvider } from "@tanstack/react-router";
import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { setWindowWidth } from "@tests/utils/set-window-width";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createAppRouter } from "../router";

const projects: projectDataSchemaType = [
	{
		id: 0,
		title: "Weather App",
		description: "A small weather dashboard.",
		githubAddress: "https://github.com/example/weather-app",
	},
];

// The generated data depends on the last build, so give the Showcase page
// known data.
vi.mock("../../services/handle-project-data", () => ({
	handleProjectData: () => projects,
}));

const renderApp = (path: string) => {
	const router = createAppRouter(
		createMemoryHistory({ initialEntries: [path] }),
	);
	render(<RouterProvider router={router} />);
	return router;
};

// The heading can render before its text updates, so retry the text check
// rather than asserting once on the first heading found.
const expectPageHeader = (name: RegExp) =>
	waitFor(() => {
		expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(name);
	});

describe("app router", () => {
	const originalWidth = window.innerWidth;

	beforeEach(() => {
		// Desktop width, so the sidebar renders and PageLayout's header applies.
		setWindowWidth(1280);
	});

	afterEach(() => {
		setWindowWidth(originalWidth);
		document.title = "";
	});

	it.each([
		["/", "Hello world!", "Home"],
		["/about", "This is the Engineering Sandbox", "About"],
		["/showcase", "Weather App", "Showcase"],
	])("renders %s inside the main and page layouts", async (path, content, title) => {
		renderApp(path);

		expect(await screen.findByText(content)).toBeInTheDocument();
		await waitFor(() => {
			expect(document.title).toBe(`The Engineering Sandbox | ${title}`);
		});
		// MainLayout
		expect(await screen.findByRole("complementary")).toBeInTheDocument();
		expect(screen.getByRole("contentinfo")).toBeInTheDocument();
		// PageLayout
		expect(screen.getByRole("main")).toHaveTextContent(content);
	});

	it.each([
		["/", "Home"],
		["/about", "about"],
		["/showcase", "showcase"],
	])("shows the page name in the PageLayout header at %s", async (path, name) => {
		renderApp(path);

		await expectPageHeader(new RegExp(`^${name}$`));
	});

	it("renders the 404 page for an unknown path", async () => {
		renderApp("/this-page-does-not-exist");

		expect(
			await screen.findByText("404 | Well this isn't good..."),
		).toBeInTheDocument();
		await waitFor(() => {
			expect(document.title).toBe("The Engineering Sandbox | 404 | Not Found");
		});
	});

	it("updates the PageLayout header after client-side navigation", async () => {
		const user = userEvent.setup();
		renderApp("/about");
		await expectPageHeader(/^about$/);

		await user.click(screen.getByRole("link", { name: /Showcase/ }));

		expect(await screen.findByText("Weather App")).toBeInTheDocument();
		await expectPageHeader(/^showcase$/);
		await waitFor(() => {
			expect(document.title).toBe("The Engineering Sandbox | Showcase");
		});
	});

	it("updates the PageLayout header when navigating with the router", async () => {
		const router = renderApp("/showcase");
		await expectPageHeader(/^showcase$/);

		await act(() => router.navigate({ to: "/" }));

		expect(await screen.findByText("Hello world!")).toBeInTheDocument();
		await expectPageHeader(/^Home$/);
	});
});
