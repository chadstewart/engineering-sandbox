import type { Meta, StoryObj } from "@storybook/react-vite";
import MobileHeader from "../mobile-header";

/** Click the menu icon to open the sheet. Phase 1 tests cover open and close. */
const meta = {
	component: MobileHeader,
	title: "Showcase/Organisms/MobileHeader",
} satisfies Meta<typeof MobileHeader>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
