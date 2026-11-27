import type { Meta, StoryObj } from "@storybook/react-vite";
import { AboutPageContent } from "../about-page-content";

const meta = {
	component: AboutPageContent,
	title: "Showcase/Pages/AboutPageContent",
} satisfies Meta<typeof AboutPageContent>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
