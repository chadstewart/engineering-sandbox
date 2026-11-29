import { createRoute, lazyRouteComponent } from "@tanstack/react-router";
import { pageLayoutRoute } from "../layout-routes";

export const homeRoute = createRoute({
	getParentRoute: () => pageLayoutRoute,
	path: "/",
	component: lazyRouteComponent(
		() => import("../../components/pages/home"),
		"HomePage",
	),
});
