import { afterEach, describe, expect, it, vi } from "vitest";
import { setWindowWidth } from "../set-window-width";

describe("setWindowWidth", () => {
	const originalWidth = window.innerWidth;

	afterEach(() => {
		setWindowWidth(originalWidth);
	});

	it("sets window.innerWidth", () => {
		setWindowWidth(390);

		expect(window.innerWidth).toBe(390);
	});

	it("fires a resize event", () => {
		const onResize = vi.fn();
		window.addEventListener("resize", onResize);

		setWindowWidth(1280);

		expect(onResize).toHaveBeenCalledOnce();
		window.removeEventListener("resize", onResize);
	});
});
