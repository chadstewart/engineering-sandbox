import { Outlet, useLocation } from "@tanstack/react-router";

export const PageLayout = () => {
	// Read the path from the router, so the header updates on client-side
	// navigation.
	const pathname = useLocation({ select: (location) => location.pathname });
	const pageName = pathname.split("/")[1];

	return (
		<div className="px-2 w-full">
			<header className="hidden xl:block capitalize py-2 border-b-2">
				<h2 className="font-semibold">
					{pageName && !pageName.includes("redirect") ? pageName : "Home"}
				</h2>
			</header>
			<main className="px-2 w-full">
				<Outlet />
			</main>
		</div>
	);
};
