import { renderHook } from "@testing-library/react";
import { setWindowWidth } from "@tests/utils/set-window-width";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useScreenSize } from "../use-screen-size";

describe("useScreenSize", () => {
	const originalWidth = window.innerWidth;

	afterEach(() => {
		setWindowWidth(originalWidth);
		vi.restoreAllMocks();
	});

	it("returns window.innerWidth", () => {
		setWindowWidth(1024);

		const { result } = renderHook(() => useScreenSize());

		expect(result.current).toBe(1024);
	});

	it("updates when the window is resized", () => {
		setWindowWidth(1024);
		const { result } = renderHook(() => useScreenSize());

		setWindowWidth(390);

		expect(result.current).toBe(390);
	});

	it("removes its resize listener on unmount", () => {
		const addListener = vi.spyOn(window, "addEventListener");
		const removeListener = vi.spyOn(window, "removeEventListener");
		const { unmount } = renderHook(() => useScreenSize());
		const resizeHandler = addListener.mock.calls.find(
			([type]) => type === "resize",
		)?.[1];
		expect(resizeHandler).toBeTypeOf("function");

		unmount();

		expect(removeListener).toHaveBeenCalledWith("resize", resizeHandler);
	});

	it("stops updating after unmount", () => {
		setWindowWidth(1024);
		const { result, unmount } = renderHook(() => useScreenSize());

		unmount();
		setWindowWidth(390);

		expect(result.current).toBe(1024);
	});
});
