import type { Meta, StoryObj } from "@storybook/react-vite";
import { PiCodesandboxLogoFill } from "react-icons/pi";
import Icon from "../icon";

const meta = {
	component: Icon,
	title: "Showcase/Atoms/Icon",
	args: {
		Icon: PiCodesandboxLogoFill,
		iconAlt: "Engineering Sandbox Logo",
	},
} satisfies Meta<typeof Icon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const CustomSize: Story = {
	args: { size: 48 },
};

export const CustomColor: Story = {
	args: { color: "#7c3aed" },
};
