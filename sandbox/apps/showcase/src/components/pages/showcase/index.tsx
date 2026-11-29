import { updateTitle } from "../../../lib/util/update-title";
import { handleProjectData } from "../../../services/handle-project-data";
import { ShowcasePageContent } from "./showcase-page-content";

export const ShowcasePage = () => {
	updateTitle("Showcase");
	const data = handleProjectData();

	return <ShowcasePageContent projectData={data} />;
};
