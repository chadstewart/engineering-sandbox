import { createRoute, lazyRouteComponent } from "@tanstack/react-router";
import { pageLayoutRoute } from "../layout-routes";

export const aboutRoute = createRoute({
	getParentRoute: () => pageLayoutRoute,
	path: "/about",
	component: lazyRouteComponent(
		() => import("../../components/pages/about"),
		"AboutPage",
	),
});
