import type { Meta, StoryObj } from "@storybook/react-vite";
import { IoIosInformationCircle } from "react-icons/io";
import { IoHomeSharp } from "react-icons/io5";
import { RiGalleryView } from "react-icons/ri";
import { SidebarContent } from "../sidebar-content";

const meta = {
	component: SidebarContent,
	title: "Showcase/Molecules/SidebarContent",
} satisfies Meta<typeof SidebarContent>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		navItems: [
			{
				id: 1,
				appUrl: { internalUrl: "/" },
				text: "Home",
				icon: IoHomeSharp,
				iconAlt: "Home page link icon",
			},
			{
				id: 2,
				appUrl: { internalUrl: "/about" },
				text: "About",
				icon: IoIosInformationCircle,
				iconAlt: "About page link icon",
			},
			{
				id: 3,
				appUrl: { internalUrl: "/showcase" },
				text: "Showcase",
				icon: RiGalleryView,
				iconAlt: "Showcase page link icon",
				isProtectedLink: true,
			},
		],
	},
};
