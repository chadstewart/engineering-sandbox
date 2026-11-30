// The jsdom environment, the jest-dom matchers and `afterEach(cleanup)` come
// from the shared preset's setup file, which runs before this one.

// jsdom doesn't implement scrolling. TanStack Router calls `window.scrollTo`
// on every navigation, which otherwise logs "Not implemented" in every test.
window.scrollTo = () => undefined;

// MainLayout loads these with `React.lazy()`. Without preloading, the first
// render in each test file compiles them on demand, which can exceed Testing
// Library's 1s `findBy*` timeout on a loaded CI runner. Keep this list in sync
// with the `lazy()` imports in src/components/templates/layout/main/index.tsx.
await Promise.all([
	import("../src/components/organisms/sidebar/sidebar"),
	import("../src/components/organisms/mobile-header/mobile-header"),
]);
