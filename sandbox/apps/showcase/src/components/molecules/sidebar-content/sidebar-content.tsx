import type { NavItemProps } from "../../../lib/types/nav-item-props";
import { Nav } from "../nav/nav";

interface SidebarContentProps {
	navItems: NavItemProps[];
}

export const SidebarContent = ({ navItems }: SidebarContentProps) => {
	return <Nav navItems={navItems} />;
};
