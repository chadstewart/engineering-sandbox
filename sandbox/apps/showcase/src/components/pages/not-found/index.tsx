import { updateTitle } from "../../../lib/util/update-title";
import { NotFoundContent } from "./not-found-page-content.tsx";

const NotFound = () => {
	updateTitle("404 | Not Found");

	return <NotFoundContent />;
};

export default NotFound;
