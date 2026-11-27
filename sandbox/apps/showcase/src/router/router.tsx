import {
	createRootRoute,
	createRoute,
	createRouter,
	type RouterHistory,
} from "@tanstack/react-router";
import { MainLayout } from "@/components/templates/layout/main";
import { PageLayout } from "@/components/templates/layout/page";
import { aboutRoute } from "./about";
import { homeRoute } from "./home";
import { notFoundRoute } from "./not-found/not-found";
import { showcaseRoute } from "./showcase";

export const rootRoute = createRootRoute({
	component: MainLayout,
});

export const pageLayoutRoute = createRoute({
	getParentRoute: () => rootRoute,
	component: PageLayout,
	id: "pageLayout",
});

const routeTree = rootRoute.addChildren([
	pageLayoutRoute.addChildren([homeRoute, aboutRoute, showcaseRoute]),
]);

/**
 * Creates the app's router. The app passes a browser history, and tests pass
 * a memory history so they can start at any URL.
 */
export const createAppRouter = (history: RouterHistory) =>
	createRouter({
		routeTree,
		history,
		defaultNotFoundComponent: notFoundRoute,
	});

declare module "@tanstack/react-router" {
	interface Register {
		router: ReturnType<typeof createAppRouter>;
	}
}
