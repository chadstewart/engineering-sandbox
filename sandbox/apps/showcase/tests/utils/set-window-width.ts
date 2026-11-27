import { act } from "@testing-library/react";

/**
 * Sets `window.innerWidth` and fires a `resize` event inside `act()`, so any
 * component listening for resizes re-renders before the test continues.
 */
export const setWindowWidth = (width: number) => {
	act(() => {
		Object.defineProperty(window, "innerWidth", {
			configurable: true,
			writable: true,
			value: width,
		});
		window.dispatchEvent(new Event("resize"));
	});
};
