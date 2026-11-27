import type { Meta, StoryObj } from "@storybook/react-vite";
import { Logo } from "../logo";

const meta = {
	component: Logo,
	title: "Showcase/Molecules/Logo",
} satisfies Meta<typeof Logo>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Plain: Story = {};

export const AsLink: Story = {
	args: { link: true },
};
