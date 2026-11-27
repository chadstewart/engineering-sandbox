import { render, screen } from "@testing-library/react";
import { RiGalleryView } from "react-icons/ri";
import { describe, expect, it } from "vitest";
import { NavItemDropdown } from "../nav-item-dropdown";

describe("NavItemDropdown", () => {
	it("renders the icon and text when icon is set", () => {
		render(
			<NavItemDropdown
				text="Projects"
				icon={RiGalleryView}
				iconAlt="Projects icon"
			/>,
		);

		expect(screen.getByTitle("Projects icon")).toBeInTheDocument();
		expect(screen.getByText("Projects")).toBeInTheDocument();
	});

	it("renders only the text when icon isn't set", () => {
		// `icon` is required by the type, but the component guards against it
		// being missing at runtime.
		render(
			<NavItemDropdown
				text="Projects"
				icon={undefined as never}
				iconAlt="Projects icon"
			/>,
		);

		expect(screen.queryByTitle("Projects icon")).not.toBeInTheDocument();
		expect(screen.getByText("Projects")).toBeInTheDocument();
	});
});
