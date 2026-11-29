import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@engineering-sandbox/ui/components/accordion";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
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

const items = ["one", "two", "three"];

function Items() {
	return items.map((item) => (
		<AccordionItem key={item} value={item}>
			<AccordionTrigger>Trigger {item}</AccordionTrigger>
			<AccordionContent>Content {item}</AccordionContent>
		</AccordionItem>
	));
}

const trigger = (item: string) =>
	screen.getByRole("button", { name: `Trigger ${item}` });

const isOpen = (item: string) =>
	trigger(item).getAttribute("aria-expanded") === "true";

// jsdom doesn't run CSS animations, so Radix unmounts closed content right
// away and only open items have a region.
const openRegions = () =>
	screen.queryAllByRole("region").map((region) => region.textContent);

describe("Accordion", () => {
	let consoleError: MockInstance<typeof console.error>;

	beforeEach(() => {
		consoleError = vi.spyOn(console, "error");
	});

	afterEach(() => {
		expect(consoleError).not.toHaveBeenCalled();
		consoleError.mockRestore();
	});

	it("gives every part its data-slot", () => {
		render(
			<Accordion type="single" defaultValue="one" data-testid="root">
				<Items />
			</Accordion>,
		);

		expect(screen.getByTestId("root")).toHaveAttribute(
			"data-slot",
			"accordion",
		);
		expect(trigger("one").closest("[data-slot=accordion-item]")).not.toBeNull();
		expect(trigger("one")).toHaveAttribute("data-slot", "accordion-trigger");
		expect(screen.getByRole("region")).toHaveAttribute(
			"data-slot",
			"accordion-content",
		);
		expect(
			trigger("one").querySelectorAll("[data-slot=accordion-trigger-icon]"),
		).toHaveLength(2);
	});

	it("opens an item from defaultValue on first render", () => {
		render(
			<Accordion type="single" defaultValue="two">
				<Items />
			</Accordion>,
		);

		expect(openRegions()).toEqual(["Content two"]);
		expect(isOpen("two")).toBe(true);
	});

	it("starts with every item closed", () => {
		render(
			<Accordion type="single">
				<Items />
			</Accordion>,
		);

		expect(openRegions()).toEqual([]);
		for (const item of items) {
			expect(trigger(item)).toHaveAttribute("aria-expanded", "false");
		}
	});

	it('closes the open item when another opens with type="single"', async () => {
		const user = userEvent.setup();
		render(
			<Accordion type="single">
				<Items />
			</Accordion>,
		);

		await user.click(trigger("one"));
		expect(openRegions()).toEqual(["Content one"]);

		await user.click(trigger("two"));
		expect(openRegions()).toEqual(["Content two"]);
		expect(trigger("one")).toHaveAttribute("aria-expanded", "false");
		expect(trigger("two")).toHaveAttribute("aria-expanded", "true");
	});

	it('closes the open item when clicked with type="single" collapsible', async () => {
		const user = userEvent.setup();
		render(
			<Accordion type="single" collapsible defaultValue="one">
				<Items />
			</Accordion>,
		);

		await user.click(trigger("one"));

		expect(openRegions()).toEqual([]);
		expect(isOpen("one")).toBe(false);
	});

	it('keeps the open item open when clicked with type="single" and no collapsible', async () => {
		const user = userEvent.setup();
		render(
			<Accordion type="single" defaultValue="one">
				<Items />
			</Accordion>,
		);

		await user.click(trigger("one"));

		expect(openRegions()).toEqual(["Content one"]);
		expect(isOpen("one")).toBe(true);
	});

	it('opens every item at once and closes them one at a time with type="multiple"', async () => {
		const user = userEvent.setup();
		render(
			<Accordion type="multiple">
				<Items />
			</Accordion>,
		);

		for (const item of items) {
			await user.click(trigger(item));
		}
		expect(openRegions()).toEqual([
			"Content one",
			"Content two",
			"Content three",
		]);

		await user.click(trigger("two"));
		expect(openRegions()).toEqual(["Content one", "Content three"]);

		await user.click(trigger("one"));
		expect(openRegions()).toEqual(["Content three"]);
	});

	it("stops every item from opening when disabled", async () => {
		const user = userEvent.setup();
		render(
			<Accordion type="multiple" disabled>
				<Items />
			</Accordion>,
		);

		for (const item of items) {
			expect(trigger(item)).toBeDisabled();
			await user.click(trigger(item));
		}

		expect(openRegions()).toEqual([]);
	});

	it.each<[string, (className: string) => React.ReactElement, string, string]>([
		[
			"Accordion",
			(className) => (
				<Accordion type="single" className={className} data-testid="target" />
			),
			"flex-row",
			"flex-col",
		],
		[
			"AccordionItem",
			(className) => (
				<Accordion type="single">
					<AccordionItem
						value="one"
						className={className}
						data-testid="target"
					/>
				</Accordion>
			),
			"not-last:border-b-2",
			"not-last:border-b",
		],
		[
			"AccordionTrigger",
			(className) => (
				<Accordion type="single">
					<AccordionItem value="one">
						<AccordionTrigger className={className} data-testid="target">
							Trigger
						</AccordionTrigger>
					</AccordionItem>
				</Accordion>
			),
			"py-4",
			"py-2.5",
		],
	])("%s merges className, letting a conflicting class replace the default", (_, renderPart, custom, replaced) => {
		render(renderPart(custom));
		const target = screen.getByTestId("target");

		expect(target).toHaveClass(custom);
		expect(target).not.toHaveClass(replaced);
	});

	it("puts AccordionContent's className on its inner <div>, not the content element", () => {
		render(
			<Accordion type="single" defaultValue="one">
				<AccordionItem value="one">
					<AccordionTrigger>Trigger</AccordionTrigger>
					<AccordionContent className="pb-6">Content</AccordionContent>
				</AccordionItem>
			</Accordion>,
		);
		const region = screen.getByRole("region");
		const inner = screen.getByText("Content");

		expect(region).not.toHaveClass("pb-6");
		expect(inner.parentElement).toBe(region);
		expect(inner).toHaveClass("pb-6");
		expect(inner).not.toHaveClass("pb-2.5");
	});
});
