import { createRoute, lazyRouteComponent } from "@tanstack/react-router";
import { pageLayoutRoute } from "../layout-routes";

export const showcaseRoute = createRoute({
	getParentRoute: () => pageLayoutRoute,
	path: "/showcase",
	component: lazyRouteComponent(
		() => import("../../components/pages/showcase"),
		"ShowcasePage",
	),
});
