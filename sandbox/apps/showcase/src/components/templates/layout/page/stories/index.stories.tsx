import type { Meta, StoryObj } from "@storybook/react-vite";
import { PageLayout } from "..";

/** The header only shows at 1280px and up, which matches Tailwind's `xl`. */
const meta = {
	component: PageLayout,
	title: "Showcase/Templates/PageLayout",
	parameters: {
		router: {
			outlet: <p>Page content renders here.</p>,
		},
	},
} satisfies Meta<typeof PageLayout>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
