import type { Meta, StoryObj } from "@storybook/react-vite";
import { AboutPage } from "..";

const meta = {
	component: AboutPage,
	title: "Showcase/Pages/AboutPage",
} satisfies Meta<typeof AboutPage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
