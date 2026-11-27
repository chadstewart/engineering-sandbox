import type { Meta, StoryObj } from "@storybook/react-vite";
import { SidebarContentWrapper } from "../sidebar-content-wrapper";

const meta = {
	component: SidebarContentWrapper,
	title: "Showcase/Molecules/SidebarContentWrapper",
} satisfies Meta<typeof SidebarContentWrapper>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
