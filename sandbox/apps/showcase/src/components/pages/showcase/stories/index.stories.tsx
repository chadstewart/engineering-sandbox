import type { Meta, StoryObj } from "@storybook/react-vite";
import { ShowcasePage } from "..";

/** Loads the real generated project data, so it shows whatever the last build produced. */
const meta = {
	component: ShowcasePage,
	title: "Showcase/Pages/ShowcasePage",
} satisfies Meta<typeof ShowcasePage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
