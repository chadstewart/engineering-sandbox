import { render, screen } from "@testing-library/react";
import { setWindowWidth } from "@tests/utils/set-window-width";
import { afterEach, describe, expect, it } from "vitest";
import ResponsiveComponent from "..";

describe("ResponsiveComponent", () => {
	const originalWidth = window.innerWidth;

	afterEach(() => {
		setWindowWidth(originalWidth);
	});

	it("passes the current window width to the render prop", () => {
		setWindowWidth(1024);

		render(
			<ResponsiveComponent>
				{({ size }) => <p>Width: {size}</p>}
			</ResponsiveComponent>,
		);

		expect(screen.getByText("Width: 1024")).toBeInTheDocument();
	});

	it("passes the new width after a resize", () => {
		setWindowWidth(1024);
		render(
			<ResponsiveComponent>
				{({ size }) => <p>Width: {size}</p>}
			</ResponsiveComponent>,
		);

		setWindowWidth(390);

		expect(screen.getByText("Width: 390")).toBeInTheDocument();
	});
});
