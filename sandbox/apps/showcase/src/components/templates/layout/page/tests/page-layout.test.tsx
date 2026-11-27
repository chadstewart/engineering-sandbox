import { act, screen } from "@testing-library/react";
import { renderWithRouter } from "@tests/utils/render-with-router";
import { describe, expect, it } from "vitest";
import { PageLayout } from "..";

const renderAt = async (path: string) => {
	const result = renderWithRouter(<PageLayout />, {
		initialEntries: [path],
		outlet: <p>Page content</p>,
	});
	await screen.findByText("Page content");
	return result;
};

const header = () => screen.getByRole("heading", { level: 2 });

describe("PageLayout", () => {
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

	it("updates the header when the router navigates", async () => {
		const { router } = await renderAt("/about");
		expect(header()).toHaveTextContent(/^about$/);

		await act(() => router.navigate({ to: "/showcase" }));

		expect(header()).toHaveTextContent(/^showcase$/);
	});
});
