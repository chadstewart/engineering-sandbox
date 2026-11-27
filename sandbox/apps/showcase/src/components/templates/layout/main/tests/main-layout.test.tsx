import { screen } from "@testing-library/react";
import { renderWithRouter } from "@tests/utils/render-with-router";
import { setWindowWidth } from "@tests/utils/set-window-width";
import { afterEach, describe, expect, it } from "vitest";
import { MainLayout } from "..";

const PAGE = "Page content";

const renderLayout = async () => {
	renderWithRouter(<MainLayout />, { outlet: <p>{PAGE}</p> });
	// The outlet and footer aren't lazy, so this waits for the router to render.
	await screen.findByText(PAGE);
};

const sidebar = () => screen.queryByRole("complementary");
const mobileHeader = () =>
	screen.queryByRole("navigation", { name: "Mobile Header" });

describe("MainLayout", () => {
	const originalWidth = window.innerWidth;

	afterEach(() => {
		setWindowWidth(originalWidth);
	});

	it("renders the outlet and the footer", async () => {
		setWindowWidth(1280);
		await renderLayout();

		expect(screen.getByRole("contentinfo")).toBeInTheDocument();
	});

	it.each([1280, 1920])("renders only the sidebar at %ipx", async (width) => {
		setWindowWidth(width);
		await renderLayout();

		expect(await screen.findByRole("complementary")).toBeInTheDocument();
		expect(mobileHeader()).not.toBeInTheDocument();
	});

	it.each([
		2, 390, 1279,
	])("renders only the mobile header at %ipx", async (width) => {
		setWindowWidth(width);
		await renderLayout();

		expect(
			await screen.findByRole("navigation", { name: "Mobile Header" }),
		).toBeInTheDocument();
		expect(sidebar()).not.toBeInTheDocument();
	});

	it.each([
		0, 1,
	])("renders neither the sidebar nor the mobile header at %ipx", async (width) => {
		setWindowWidth(width);
		await renderLayout();

		expect(sidebar()).not.toBeInTheDocument();
		expect(mobileHeader()).not.toBeInTheDocument();
		expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
	});

	it("switches from the mobile header to the sidebar when resized from 1279px to 1280px", async () => {
		setWindowWidth(1279);
		await renderLayout();
		expect(
			await screen.findByRole("navigation", { name: "Mobile Header" }),
		).toBeInTheDocument();

		setWindowWidth(1280);

		expect(await screen.findByRole("complementary")).toBeInTheDocument();
		expect(mobileHeader()).not.toBeInTheDocument();
	});
});
