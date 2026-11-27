import { createRouter, type RouterHistory } from "@tanstack/react-router";
import { aboutRoute } from "./about";
import { homeRoute } from "./home";
import { pageLayoutRoute, rootRoute } from "./layout-routes";
import { notFoundRoute } from "./not-found/not-found";
import { showcaseRoute } from "./showcase";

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
