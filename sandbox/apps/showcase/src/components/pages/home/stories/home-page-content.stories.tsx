import type { Meta, StoryObj } from "@storybook/react-vite";
import { HomePageContent } from "../home-page-content";

const meta = {
	component: HomePageContent,
	title: "Showcase/Pages/HomePageContent",
} satisfies Meta<typeof HomePageContent>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
