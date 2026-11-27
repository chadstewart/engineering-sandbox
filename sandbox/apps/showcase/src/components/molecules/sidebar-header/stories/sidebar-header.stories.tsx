import type { Meta, StoryObj } from "@storybook/react-vite";
import { SidebarHeader } from "../sidebar-header";

const meta = {
	component: SidebarHeader,
	title: "Showcase/Molecules/SidebarHeader",
} satisfies Meta<typeof SidebarHeader>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
