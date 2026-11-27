import type { Meta, StoryObj } from "@storybook/react-vite";
import type { IconType } from "react-icons";
import { RiGalleryView } from "react-icons/ri";
import { NavItemDropdown } from "../nav-item-dropdown";

const meta = {
	component: NavItemDropdown,
	title: "Showcase/Atoms/NavItemDropdown",
	args: {
		text: "Projects",
		icon: RiGalleryView,
		iconAlt: "Projects menu icon",
	},
} satisfies Meta<typeof NavItemDropdown>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NoIcon: Story = {
	// `icon` is required by the type, but NavItemDropdown renders without it.
	args: { icon: undefined as unknown as IconType },
};
