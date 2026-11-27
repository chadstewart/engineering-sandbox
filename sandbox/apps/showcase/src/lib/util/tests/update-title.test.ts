import { afterEach, describe, expect, it } from "vitest";
import { updateTitle } from "../update-title";

describe("updateTitle", () => {
	afterEach(() => {
		document.title = "";
	});

	it("adds the page title after the site name", () => {
		updateTitle("About");

		expect(document.title).toBe("The Engineering Sandbox | About");
	});

	it.each([
		["no argument", undefined],
		["an empty string", ""],
	])("sets just the site name with %s", (_, title) => {
		updateTitle(title);

		expect(document.title).toBe("The Engineering Sandbox");
	});
});
