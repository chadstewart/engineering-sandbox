import type { Meta, StoryObj } from "@storybook/react-vite";
import heroImage from "../../../../assets/hero.png";
import { ShowcasePageContent } from "../showcase-page-content";

const meta = {
	component: ShowcasePageContent,
	title: "Showcase/Pages/ShowcasePageContent",
} satisfies Meta<typeof ShowcasePageContent>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		projectData: [
			{
				id: 0,
				title: "Engineering Sandbox",
				subTitle: "This site",
				imageLocation: heroImage,
				description:
					"A monorepo for exploring technology and product ideas, with a showcase of finished projects.",
				liveAddress: "https://theengineeringsandbox.substack.com",
				githubAddress: "https://www.github.com/chadstewart/engineering-sandbox",
			},
			{
				id: 1,
				title: "Design System",
				subTitle: "Shared UI package",
				imageLocation: heroImage,
				description:
					"Accessible React components built on Radix and Tailwind, shared across every app.",
				githubAddress:
					"https://www.github.com/chadstewart/engineering-sandbox/tree/main/sandbox/packages/ui",
			},
			{
				id: 2,
				title: "Project Data Generator",
				description:
					"A build script that validates each project's showcase.json and writes the data this page reads.",
				githubAddress:
					"https://www.github.com/chadstewart/engineering-sandbox/tree/main/sandbox/scripts",
			},
			{
				id: 3,
				title: "Newsletter",
				subTitle: "Write-ups",
				description:
					"Notes on what was built in the sandbox, what worked and what didn't.",
				liveAddress: "https://theengineeringsandbox.substack.com",
				githubAddress: "https://www.github.com/chadstewart/engineering-sandbox",
			},
		],
	},
};

export const Empty: Story = {
	args: { projectData: [] },
};
