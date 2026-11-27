import type { Meta, StoryObj } from "@storybook/react-vite";
import ResponsiveComponent from "..";

/** Resize the preview to see the width update. */
const meta = {
	component: ResponsiveComponent,
	title: "Showcase/Particles/ResponsiveComponent",
	args: {
		children: ({ size }) => <p>Window width: {size}px</p>,
	},
} satisfies Meta<typeof ResponsiveComponent>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
