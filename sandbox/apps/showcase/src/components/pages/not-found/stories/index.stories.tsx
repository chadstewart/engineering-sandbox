import type { Meta, StoryObj } from "@storybook/react-vite";
import NotFound from "..";

const meta = {
	component: NotFound,
	title: "Showcase/Pages/NotFound",
} satisfies Meta<typeof NotFound>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
