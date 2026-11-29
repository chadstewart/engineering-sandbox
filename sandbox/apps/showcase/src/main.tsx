import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/index.css";
import "@engineering-sandbox/tailwind-base/base.css";
import { createBrowserHistory, RouterProvider } from "@tanstack/react-router";
import { createAppRouter } from "./router/router.tsx";

const router = createAppRouter(createBrowserHistory());

const RouterWrapper = () => {
	return <RouterProvider router={router} />;
};

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<RouterWrapper />
	</StrictMode>,
);
