import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetDescription,
	SheetFooter,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "@engineering-sandbox/ui/components/sheet";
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

type ContentProps = React.ComponentProps<typeof SheetContent>;

function TestSheet({
	rootProps,
	contentProps,
}: {
	rootProps?: React.ComponentProps<typeof Sheet>;
	contentProps?: ContentProps;
}) {
	return (
		<Sheet {...rootProps}>
			<SheetTrigger>Open</SheetTrigger>
			<SheetContent {...contentProps}>
				<SheetHeader data-testid="header">
					<SheetTitle>Sheet title</SheetTitle>
					<SheetDescription>Sheet description</SheetDescription>
				</SheetHeader>
				<SheetFooter data-testid="footer">
					<SheetClose>Done</SheetClose>
				</SheetFooter>
			</SheetContent>
		</Sheet>
	);
}

async function openSheet(contentProps?: ContentProps) {
	const user = userEvent.setup();
	render(<TestSheet contentProps={contentProps} />);
	await user.click(screen.getByRole("button", { name: "Open" }));
	return { user, dialog: screen.getByRole("dialog") };
}

describe("Sheet", () => {
	let consoleError: MockInstance<typeof console.error>;

	beforeEach(() => {
		consoleError = vi.spyOn(console, "error");
	});

	afterEach(() => {
		expect(consoleError).not.toHaveBeenCalled();
		consoleError.mockRestore();
	});

	it("renders no dialog before the trigger is clicked", () => {
		render(<TestSheet />);

		expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
		expect(screen.getByRole("button", { name: "Open" })).toHaveAttribute(
			"data-slot",
			"sheet-trigger",
		);
	});

	it("opens a dialog named by its title and described by its description", async () => {
		const { dialog } = await openSheet();

		expect(dialog).toHaveAccessibleName("Sheet title");
		expect(dialog).toHaveAccessibleDescription("Sheet description");
		expect(dialog).toHaveAttribute("data-slot", "sheet-content");
		expect(screen.getByText("Sheet title")).toHaveAttribute(
			"data-slot",
			"sheet-title",
		);
		expect(screen.getByText("Sheet description")).toHaveAttribute(
			"data-slot",
			"sheet-description",
		);
		expect(screen.getByTestId("header")).toHaveAttribute(
			"data-slot",
			"sheet-header",
		);
		expect(screen.getByTestId("footer")).toHaveAttribute(
			"data-slot",
			"sheet-footer",
		);
	});

	it("renders a close button by default that closes the sheet", async () => {
		const { user } = await openSheet();
		const close = screen.getByRole("button", { name: "Close" });

		expect(close).toHaveAttribute("data-slot", "sheet-close");

		await user.click(close);

		expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
	});

	it("leaves out the close button with showCloseButton={false}", async () => {
		await openSheet({ showCloseButton: false });

		expect(
			screen.queryByRole("button", { name: "Close" }),
		).not.toBeInTheDocument();
	});

	it("closes when a SheetClose inside the content is clicked", async () => {
		const { user } = await openSheet({ showCloseButton: false });

		await user.click(screen.getByRole("button", { name: "Done" }));

		expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
	});

	it("closes on Escape", async () => {
		const { user } = await openSheet();

		await user.keyboard("{Escape}");

		expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
	});

	it('sets data-side to "right" by default', async () => {
		const { dialog } = await openSheet();
		expect(dialog).toHaveAttribute("data-side", "right");
	});

	it.each([
		"top",
		"right",
		"bottom",
		"left",
	] as const)("sets data-side to %s", async (side) => {
		const { dialog } = await openSheet({ side });
		expect(dialog).toHaveAttribute("data-side", side);
	});

	it("merges className, letting a conflicting class replace the default", async () => {
		const { dialog } = await openSheet({ className: "gap-8" });

		expect(dialog).toHaveClass("gap-8");
		expect(dialog).not.toHaveClass("gap-4");
	});

	it("follows open and reports changes through onOpenChange when controlled", async () => {
		const user = userEvent.setup();
		const onOpenChange = vi.fn();
		const { rerender } = render(
			<TestSheet rootProps={{ open: true, onOpenChange }} />,
		);

		expect(screen.getByRole("dialog")).toBeInTheDocument();

		await user.keyboard("{Escape}");

		expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
		// The parent hasn't changed `open`, so the sheet stays open.
		expect(screen.getByRole("dialog")).toBeInTheDocument();

		rerender(<TestSheet rootProps={{ open: false, onOpenChange }} />);

		expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
	});
});
