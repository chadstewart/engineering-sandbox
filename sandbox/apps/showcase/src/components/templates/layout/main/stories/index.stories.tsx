import type { Meta, StoryObj } from "@storybook/react-vite";
import { MainLayout } from "..";

const meta = {
	component: MainLayout,
	title: "Showcase/Templates/MainLayout",
	parameters: {
		layout: "fullscreen",
		router: {
			outlet: <p className="p-4">Page content renders here.</p>,
		},
		// MainLayout switches from the mobile header to the sidebar at 1280px.
		viewport: {
			options: {
				desktop: {
					name: "Desktop (1280 x 800)",
					styles: { width: "1280px", height: "800px" },
					type: "desktop",
				},
				mobile: {
					name: "Mobile (390 x 844)",
					styles: { width: "390px", height: "844px" },
					type: "mobile",
				},
			},
		},
	},
} satisfies Meta<typeof MainLayout>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {
	globals: { viewport: { value: "desktop", isRotated: false } },
};

export const Mobile: Story = {
	globals: { viewport: { value: "mobile", isRotated: false } },
};
