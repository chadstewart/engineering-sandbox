import { screen } from "@testing-library/react";
import { renderWithRouter } from "@tests/utils/render-with-router";
import { afterEach, describe, expect, it } from "vitest";
import { PageLayout } from "..";

// PageLayout reads the page name from `document.location.href`, so set the
// real URL before rendering. The router only fills the <Outlet>.
const renderAt = async (path: string) => {
	window.history.pushState({}, "", path);
	renderWithRouter(<PageLayout />, { outlet: <p>Page content</p> });
	await screen.findByText("Page content");
};

const header = () => screen.getByRole("heading", { level: 2 });

describe("PageLayout", () => {
	afterEach(() => {
		window.history.pushState({}, "", "/");
	});

	it("shows Home when there's no first path segment", async () => {
		await renderAt("/");

		expect(header()).toHaveTextContent(/^Home$/);
	});

	it.each([
		"/redirect",
		"/some-redirect-page",
	])("shows Home when the first segment contains redirect (%s)", async (path) => {
		await renderAt(path);

		expect(header()).toHaveTextContent(/^Home$/);
	});

	it.each([
		["/about", "about"],
		["/showcase", "showcase"],
		["/showcase/project-1", "showcase"],
	])("shows the first path segment for %s", async (path, expected) => {
		await renderAt(path);

		expect(header()).toHaveTextContent(new RegExp(`^${expected}$`));
	});

	it("renders the outlet inside <main>", async () => {
		await renderAt("/about");

		expect(screen.getByRole("main")).toHaveTextContent("Page content");
	});
});
