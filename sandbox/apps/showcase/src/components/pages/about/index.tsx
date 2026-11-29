import { updateTitle } from "../../../lib/util/update-title";
import { AboutPageContent } from "./about-page-content";

export const AboutPage = () => {
	updateTitle("About");

	return <AboutPageContent />;
};
