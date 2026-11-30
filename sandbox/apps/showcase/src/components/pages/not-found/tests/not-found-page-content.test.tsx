import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { NotFoundContent } from "../not-found-page-content";

describe("NotFoundContent", () => {
	it("renders the 404 message", () => {
		render(<NotFoundContent />);

		expect(
			screen.getByText("404 | Well this isn't good..."),
		).toBeInTheDocument();
	});
});
