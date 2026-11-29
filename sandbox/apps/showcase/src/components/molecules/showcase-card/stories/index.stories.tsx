import type { Meta, StoryObj } from "@storybook/react-vite";
import heroImage from "../../../../assets/hero.png";
import { ShowcaseCard } from "..";

const meta = {
	component: ShowcaseCard,
	title: "Showcase/Molecules/ShowcaseCard",
	args: {
		title: "Engineering Sandbox",
		description:
			"A monorepo for exploring technology and product ideas, with a showcase of finished projects.",
		imageLocation: heroImage,
		liveAddress: "https://theengineeringsandbox.substack.com",
		githubAddress: "https://www.github.com/chadstewart/engineering-sandbox",
	},
} satisfies Meta<typeof ShowcaseCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Full: Story = {};

export const NoImage: Story = {
	args: { imageLocation: undefined },
};

export const NoLiveLink: Story = {
	args: { liveAddress: undefined },
};

export const Minimal: Story = {
	args: { imageLocation: undefined, liveAddress: undefined },
};
