import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import useMainNav from "../use-main-nav";

const getNav = () => renderHook(() => useMainNav()).result.current;

describe("useMainNav", () => {
	it("returns 4 items with ids 1 to 4", () => {
		const nav = getNav();

		expect(nav).toHaveLength(4);
		expect(nav.map((item) => item.id)).toEqual([1, 2, 3, 4]);
	});

	it("links Home, About and Showcase to their internal URLs", () => {
		const internal = getNav().filter((item) => item.appUrl.internalUrl);

		expect(
			internal.map((item) => [item.text, item.appUrl.internalUrl]),
		).toEqual([
			["Home", "/"],
			["About", "/about"],
			["Showcase", "/showcase"],
		]);
	});

	it("links the Newsletter externally", () => {
		const newsletter = getNav().find((item) => item.text === "Newsletter");

		expect(newsletter?.appUrl.internalUrl).toBeUndefined();
		expect(newsletter?.appUrl.externalUrl).toBe(
			"https://theengineeringsandbox.substack.com",
		);
		expect(newsletter?.appUrl.externalLinkAlt).toBeTruthy();
	});

	it("gives every item an icon and alt text", () => {
		for (const item of getNav()) {
			expect(item.icon).toBeTypeOf("function");
			expect(item.iconAlt).toBeTruthy();
		}
	});
});
