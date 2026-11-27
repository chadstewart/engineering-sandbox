import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// jsdom doesn't implement scrolling. TanStack Router calls `window.scrollTo`
// on every navigation, which otherwise logs "Not implemented" in every test.
window.scrollTo = () => undefined;

afterEach(() => {
	cleanup();
});
