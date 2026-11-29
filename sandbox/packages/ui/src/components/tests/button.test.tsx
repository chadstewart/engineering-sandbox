import { Button } from "@engineering-sandbox/ui/components/button";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

describe("Button", () => {
	it("renders a button", () => {
		render(<Button>Click</Button>);
		expect(screen.getByRole("button", { name: "Click" })).toBeInTheDocument();
	});

	it("starts with an empty document because cleanup ran", () => {
		expect(document.body).toBeEmptyDOMElement();
	});
});
