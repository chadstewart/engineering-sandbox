import type { Meta, StoryObj } from "@storybook/react-vite";
import type { IconType } from "react-icons";
import { IoIosInformationCircle } from "react-icons/io";
import { IoNewspaperOutline } from "react-icons/io5";
import { NavItem } from "../nav-item";

const meta = {
	component: NavItem,
	title: "Showcase/Atoms/NavItem",
	args: {
		appUrl: { internalUrl: "/about" },
		text: "About",
		icon: IoIosInformationCircle,
		iconAlt: "About page link icon",
	},
} satisfies Meta<typeof NavItem>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Internal: Story = {};

export const External: Story = {
	args: {
		appUrl: {
			externalUrl: "https://theengineeringsandbox.substack.com",
			externalLinkAlt: "External link icon to Newsletter",
		},
		text: "Newsletter",
		icon: IoNewspaperOutline,
		iconAlt: "Newsletter link icon",
	},
};

export const Protected: Story = {
	args: { isProtectedLink: true },
};

export const NoIcon: Story = {
	// `icon` is required by the type, but NavItem renders without it.
	args: { icon: undefined as unknown as IconType },
};
