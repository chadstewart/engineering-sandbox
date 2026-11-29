// The jsdom environment, the jest-dom matchers and `afterEach(cleanup)` come
// from the shared preset's setup file, which runs before this one.

// jsdom doesn't implement scrolling. TanStack Router calls `window.scrollTo`
// on every navigation, which otherwise logs "Not implemented" in every test.
window.scrollTo = () => undefined;
