import {
	Button,
	buttonVariants,
} from "@engineering-sandbox/ui/components/button";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
	afterEach,
	beforeEach,
	describe,
	expect,
	it,
	type MockInstance,
	vi,
} from "vitest";

const variants = [
	"default",
	"outline",
	"secondary",
	"ghost",
	"destructive",
	"link",
] as const;

const sizes = [
	"default",
	"xs",
	"sm",
	"lg",
	"icon",
	"icon-xs",
	"icon-sm",
	"icon-lg",
] as const;

describe("Button", () => {
	let consoleError: MockInstance<typeof console.error>;

	beforeEach(() => {
		consoleError = vi.spyOn(console, "error");
	});

	afterEach(() => {
		expect(consoleError).not.toHaveBeenCalled();
		consoleError.mockRestore();
	});

	it("renders a button", () => {
		render(<Button>Click</Button>);
		expect(screen.getByRole("button", { name: "Click" })).toBeInTheDocument();
	});

	it("starts with an empty document because cleanup ran", () => {
		expect(document.body).toBeEmptyDOMElement();
	});

	it("renders a <button> with the button slot and default variant and size", () => {
		render(<Button>Click</Button>);
		const button = screen.getByRole("button");

		expect(button.tagName).toBe("BUTTON");
		expect(button).toHaveAttribute("data-slot", "button");
		expect(button).toHaveAttribute("data-variant", "default");
		expect(button).toHaveAttribute("data-size", "default");
	});

	it.each(variants)("sets data-variant to %s", (variant) => {
		render(<Button variant={variant}>Click</Button>);
		expect(screen.getByRole("button")).toHaveAttribute("data-variant", variant);
	});

	it.each(sizes)("sets data-size to %s", (size) => {
		render(<Button size={size}>Click</Button>);
		expect(screen.getByRole("button")).toHaveAttribute("data-size", size);
	});

	it("merges className, letting a conflicting class replace the default", () => {
		render(<Button className="px-8">Click</Button>);
		const button = screen.getByRole("button");

		expect(button).toHaveClass("px-8");
		expect(button).not.toHaveClass("px-2.5");
	});

	it("renders its child instead of a <button> with asChild", () => {
		render(
			<Button asChild variant="outline" className="px-8">
				<a href="/home">Home</a>
			</Button>,
		);
		const link = screen.getByRole("link", { name: "Home" });

		expect(screen.queryByRole("button")).not.toBeInTheDocument();
		expect(link).toHaveAttribute("href", "/home");
		expect(link).toHaveAttribute("data-slot", "button");
		expect(link).toHaveAttribute("data-variant", "outline");
		expect(link).toHaveAttribute("data-size", "default");
		expect(link).toHaveClass("inline-flex", "px-8");
	});

	it("forwards native props", () => {
		render(
			<Button type="submit" disabled aria-label="Save changes">
				Save
			</Button>,
		);
		const button = screen.getByRole("button", { name: "Save changes" });

		expect(button).toHaveAttribute("type", "submit");
		expect(button).toBeDisabled();
	});

	it("calls onClick when clicked", async () => {
		const user = userEvent.setup();
		const onClick = vi.fn();
		render(<Button onClick={onClick}>Click</Button>);

		await user.click(screen.getByRole("button"));

		expect(onClick).toHaveBeenCalledOnce();
	});

	it("doesn't call onClick when disabled", async () => {
		const user = userEvent.setup();
		const onClick = vi.fn();
		render(
			<Button onClick={onClick} disabled>
				Click
			</Button>,
		);

		await user.click(screen.getByRole("button"));

		expect(onClick).not.toHaveBeenCalled();
	});
});

describe("buttonVariants", () => {
	it("returns the default variant and size classes with no arguments", () => {
		const classes = buttonVariants().split(" ");

		expect(classes).toContain("bg-primary");
		expect(classes).toContain("h-8");
	});

	it("returns a different variant's classes when asked", () => {
		const classes = buttonVariants({ variant: "link" }).split(" ");

		expect(classes).not.toContain("bg-primary");
		expect(classes).toContain("underline-offset-4");
	});
});
