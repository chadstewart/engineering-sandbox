import {
	Card,
	CardAction,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@engineering-sandbox/ui/components/card";
import { render, screen } from "@testing-library/react";
import type * as React from "react";
import {
	afterEach,
	beforeEach,
	describe,
	expect,
	it,
	type MockInstance,
	vi,
} from "vitest";

const parts: [string, React.ComponentType<React.ComponentProps<"div">>][] = [
	["card", Card],
	["card-header", CardHeader],
	["card-title", CardTitle],
	["card-description", CardDescription],
	["card-action", CardAction],
	["card-content", CardContent],
	["card-footer", CardFooter],
];

describe("Card", () => {
	let consoleError: MockInstance<typeof console.error>;

	beforeEach(() => {
		consoleError = vi.spyOn(console, "error");
	});

	afterEach(() => {
		expect(consoleError).not.toHaveBeenCalled();
		consoleError.mockRestore();
	});

	it('sets data-size to "default" when size isn\'t passed', () => {
		render(<Card data-testid="card" />);
		expect(screen.getByTestId("card")).toHaveAttribute("data-size", "default");
	});

	it('sets data-size to "sm"', () => {
		render(<Card data-testid="card" size="sm" />);
		expect(screen.getByTestId("card")).toHaveAttribute("data-size", "sm");
	});

	it.each(
		parts,
	)("%s renders its children, merges className and forwards props", (slot, Part) => {
		render(
			<Part data-testid="part" id="part-id" className="custom-class">
				Content
			</Part>,
		);
		const part = screen.getByTestId("part");

		expect(part).toHaveTextContent("Content");
		expect(part).toHaveAttribute("data-slot", slot);
		expect(part).toHaveAttribute("id", "part-id");
		expect(part).toHaveClass("custom-class");
	});

	it("merges className, letting a conflicting class replace the default", () => {
		render(<CardTitle data-testid="title" className="text-xl" />);
		const title = screen.getByTestId("title");

		expect(title).toHaveClass("text-xl", "font-medium");
		expect(title).not.toHaveClass("text-base");
	});

	it("renders a full card", () => {
		render(
			<Card>
				<CardHeader>
					<CardTitle>Title</CardTitle>
					<CardDescription>Description</CardDescription>
					<CardAction>Action</CardAction>
				</CardHeader>
				<CardContent>Body</CardContent>
				<CardFooter>Footer</CardFooter>
			</Card>,
		);

		for (const text of ["Title", "Description", "Action", "Body", "Footer"]) {
			expect(screen.getByText(text)).toBeInTheDocument();
		}
	});
});
