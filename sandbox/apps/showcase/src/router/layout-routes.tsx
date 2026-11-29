import { createRootRoute, createRoute } from "@tanstack/react-router";
import { MainLayout } from "../components/templates/layout/main";
import { PageLayout } from "../components/templates/layout/page";

// These live in their own module so the page routes can import
// `pageLayoutRoute` without a circular import through router.tsx.

export const rootRoute = createRootRoute({
	component: MainLayout,
});

export const pageLayoutRoute = createRoute({
	getParentRoute: () => rootRoute,
	component: PageLayout,
	id: "pageLayout",
});
