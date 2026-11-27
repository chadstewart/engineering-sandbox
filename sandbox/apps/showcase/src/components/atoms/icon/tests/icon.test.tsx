import { render, screen } from "@testing-library/react";
import { FaLock } from "react-icons/fa";
import { describe, expect, it } from "vitest";
import Icon from "../icon";

const getSvg = () => {
	const svg = screen.getByTitle("Lock").closest("svg");
	if (!svg) throw new Error("Icon did not render an <svg>");
	return svg;
};

describe("Icon", () => {
	it("uses iconAlt as the svg title", () => {
		render(<Icon Icon={FaLock} iconAlt="Lock" />);

		expect(screen.getByTitle("Lock")).toBeInTheDocument();
	});

	it("defaults size to 24", () => {
		render(<Icon Icon={FaLock} iconAlt="Lock" />);

		expect(getSvg()).toHaveAttribute("width", "24");
		expect(getSvg()).toHaveAttribute("height", "24");
	});

	it("uses size when it's passed", () => {
		render(<Icon Icon={FaLock} iconAlt="Lock" size={16} />);

		expect(getSvg()).toHaveAttribute("width", "16");
		expect(getSvg()).toHaveAttribute("height", "16");
	});

	it("forwards color when it's set", () => {
		render(<Icon Icon={FaLock} iconAlt="Lock" color="red" />);

		expect(getSvg()).toHaveStyle({ color: "rgb(255, 0, 0)" });
	});

	it("sets no color when color isn't passed", () => {
		render(<Icon Icon={FaLock} iconAlt="Lock" />);

		expect(getSvg().style.color).toBe("");
	});
});
