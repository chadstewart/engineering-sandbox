import type { Meta, StoryObj } from "@storybook/react-vite";
import { NotFoundContent } from "../not-found-page-content";

const meta = {
	component: NotFoundContent,
	title: "Showcase/Pages/NotFoundContent",
} satisfies Meta<typeof NotFoundContent>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
