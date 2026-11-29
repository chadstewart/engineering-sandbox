import { cn } from "@engineering-sandbox/ui/lib/utils";
import { describe, expect, it } from "vitest";

describe("cn", () => {
	it("joins class names", () => {
		expect(cn("a", "b", "c")).toBe("a b c");
	});

	it("drops falsy values", () => {
		expect(cn("a", false, null, undefined, "", "b")).toBe("a b");
	});

	it("accepts arrays", () => {
		expect(cn(["a", ["b", "c"]], "d")).toBe("a b c d");
	});

	it("accepts objects of class names to booleans", () => {
		expect(cn({ a: true, b: false, c: true })).toBe("a c");
	});

	it("keeps the last of two conflicting Tailwind classes", () => {
		expect(cn("px-2", "px-4")).toBe("px-4");
		expect(cn("text-sm", { "text-lg": true })).toBe("text-lg");
	});

	it("keeps Tailwind classes that don't conflict", () => {
		expect(cn("px-2", "py-4")).toBe("px-2 py-4");
	});

	it("returns an empty string with no input", () => {
		expect(cn()).toBe("");
	});
});
