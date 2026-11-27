import {
	createMemoryHistory,
	createRootRoute,
	createRoute,
	createRouter,
	RouterProvider,
} from "@tanstack/react-router";
import { render } from "@testing-library/react";
import type { ReactNode } from "react";

interface RenderWithRouterOptions {
	/** The URLs in the memory history. The router starts at the last one. Defaults to `["/"]`. */
	initialEntries?: string[];
	/** What a child route renders at every path, to fill an `<Outlet>` in `ui`. */
	outlet?: ReactNode;
}

/**
 * Renders `ui` inside a small TanStack router with an in-memory history, so
 * components that use `<Link>` or `<Outlet>` can render in tests.
 *
 * `ui` is the root route's component, so it stays mounted while navigating.
 * A catch-all child route renders `outlet` at every path.
 *
 * Returns the RTL render result and the router, so tests can navigate. The
 * router renders asynchronously, so use `findBy*` for the first assertion.
 */
export const renderWithRouter = (
	ui: ReactNode,
	{ initialEntries = ["/"], outlet = null }: RenderWithRouterOptions = {},
) => {
	const rootRoute = createRootRoute({
		component: () => ui,
	});

	const catchAllRoute = createRoute({
		getParentRoute: () => rootRoute,
		path: "$",
		component: () => outlet,
	});

	const router = createRouter({
		routeTree: rootRoute.addChildren([catchAllRoute]),
		history: createMemoryHistory({ initialEntries }),
	});

	const result = render(<RouterProvider router={router} />);

	return { ...result, router };
};
