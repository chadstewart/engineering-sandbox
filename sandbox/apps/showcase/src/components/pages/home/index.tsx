import { updateTitle } from "../../../lib/util/update-title";
import { HomePageContent } from "./home-page-content";

export const HomePage = () => {
	updateTitle("Home");

	return <HomePageContent />;
};
