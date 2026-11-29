import type { Meta, StoryObj } from "@storybook/react-vite";
import { IoHomeSharp } from "react-icons/io5";
import { RiCodeSSlashLine, RiGalleryView } from "react-icons/ri";
import useMainNav from "../../../../lib/hooks/use-main-nav";
import { Nav } from "../nav";

const meta = {
	component: Nav,
	title: "Showcase/Molecules/Nav",
	args: { navItems: [] },
} satisfies Meta<typeof Nav>;

export default meta;

type Story = StoryObj<typeof meta>;

// A component, so the story can call the hook.
const NavWithMainNavData = () => <Nav navItems={useMainNav()} />;

export const MainNav: Story = {
	render: () => <NavWithMainNavData />,
};

export const WithDropdown: Story = {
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
				appUrl: { internalUrl: "/showcase" },
				text: "Projects",
				icon: RiGalleryView,
				iconAlt: "Projects menu icon",
				children: [
					{
						appUrl: { internalUrl: "/showcase" },
						text: "All projects",
						icon: RiGalleryView,
						iconAlt: "All projects link icon",
					},
					{
						appUrl: {
							externalUrl:
								"https://www.github.com/chadstewart/engineering-sandbox",
							externalLinkAlt: "External link to GitHub repo",
						},
						text: "Source code",
						icon: RiCodeSSlashLine,
						iconAlt: "Source code link icon",
					},
					{
						appUrl: {
							externalUrl: "https://theengineeringsandbox.substack.com",
							externalLinkAlt: "External link to Newsletter",
						},
						text: "Write-ups",
						icon: RiCodeSSlashLine,
						iconAlt: "Write-ups link icon",
					},
				],
			},
		],
	},
};
