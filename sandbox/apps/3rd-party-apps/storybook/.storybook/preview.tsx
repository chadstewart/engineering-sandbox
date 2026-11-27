import type { Decorator, Preview } from '@storybook/react-vite'
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router'
import { type ReactNode, useRef, useState } from 'react'
import './external-projects.css'

/**
 * Story parameters read by `withRouter`. Set them per story or per file:
 *
 * parameters: { router: { initialEntries: ['/about'], outlet: <p>Page</p> } }
 */
export interface RouterParameters {
  /** URLs in the memory history. The story starts at the last one. Defaults to `['/']`. */
  initialEntries?: string[]
  /** What the child route renders, to fill an `<Outlet>` in the story. */
  outlet?: ReactNode
}

/**
 * Renders every story inside a TanStack memory router, so components that use
 * `<Link>` or `<Outlet>` work. The story is the root route's component, and a
 * catch-all child route renders `parameters.router.outlet` at every path.
 */
const withRouter: Decorator = (Story, context) => {
  const { initialEntries = ['/'], outlet = null }: RouterParameters =
    context.parameters.router ?? {}

  // Storybook passes a new `Story` and `outlet` on every re-render (for
  // example after an args change). Keep the latest in refs so the router,
  // which is built once, always renders them.
  const storyRef = useRef(Story)
  storyRef.current = Story
  const outletRef = useRef(outlet)
  outletRef.current = outlet

  // Build the router once so navigating inside a story isn't reset when
  // Storybook re-renders it.
  const [router] = useState(() => {
    const rootRoute = createRootRoute({
      component: () => {
        const CurrentStory = storyRef.current
        return <CurrentStory />
      },
    })
    const catchAllRoute = createRoute({
      getParentRoute: () => rootRoute,
      path: '$',
      component: () => outletRef.current,
    })

    return createRouter({
      routeTree: rootRoute.addChildren([catchAllRoute]),
      history: createMemoryHistory({ initialEntries }),
    })
  })

  return <RouterProvider router={router} />
}

const preview: Preview = {
  decorators: [withRouter],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    }
  },
};

export default preview;
