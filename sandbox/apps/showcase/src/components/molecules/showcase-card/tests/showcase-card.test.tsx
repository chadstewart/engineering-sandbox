import type { projectDataSchemaBaseType } from "@engineering-sandbox/project-data/project-data-types";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ShowcaseCard } from "..";

const baseProject: projectDataSchemaBaseType = {
	title: "Weather App",
	description: "A small weather dashboard.",
	githubAddress: "https://github.com/example/weather-app",
};

const IMAGE = "https://example.com/weather.png";
const LIVE = "https://weather.example.com";

describe("ShowcaseCard", () => {
	it.each([
		{ imageLocation: undefined, liveAddress: undefined },
		{ imageLocation: IMAGE, liveAddress: undefined },
		{ imageLocation: undefined, liveAddress: LIVE },
		{ imageLocation: IMAGE, liveAddress: LIVE },
	])("renders optional parts only when set (image: $imageLocation, live: $liveAddress)", ({
		imageLocation,
		liveAddress,
	}) => {
		render(
			<ShowcaseCard
				{...baseProject}
				imageLocation={imageLocation}
				liveAddress={liveAddress}
			/>,
		);

		expect(screen.getByText("Weather App")).toBeInTheDocument();
		expect(screen.getByText("A small weather dashboard.")).toBeInTheDocument();

		const image = screen.queryByRole("img", {
			name: "Display for Weather App",
		});
		if (imageLocation) {
			expect(image).toHaveAttribute("src", IMAGE);
		} else {
			expect(image).not.toBeInTheDocument();
		}

		const liveLink = screen.queryByTitle("Live Project")?.closest("a");
		if (liveAddress) {
			expect(liveLink).toHaveAttribute("href", LIVE);
			expect(liveLink).toHaveAttribute("target", "_blank");
			expect(liveLink).toHaveAttribute("rel", "noopener noreferrer");
		} else {
			expect(liveLink).toBeUndefined();
		}

		const githubLink = screen
			.getByTitle("GitHub repo for Weather App")
			.closest("a");
		expect(githubLink).toHaveAttribute("href", baseProject.githubAddress);
		expect(githubLink).toHaveAttribute("target", "_blank");
		expect(githubLink).toHaveAttribute("rel", "noopener noreferrer");
	});
});
