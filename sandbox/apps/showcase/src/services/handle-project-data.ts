import jsonFileData from "@engineering-sandbox/project-data/project-data.json";
import {
	projectDataSchema,
	type projectDataSchemaType,
} from "@engineering-sandbox/project-data/project-data-types";
import * as zod from "zod/mini";

export const handleProjectData = () => {
	return parseProjectData(jsonFileData);
};

/**
 * Validates project data and gives each project a sequential id starting at
 * 0. Returns `[]` and logs the error when the data is invalid.
 */
export const parseProjectData = (
	dataFromJsonFile: unknown,
): projectDataSchemaType => {
	try {
		const parsedData = zod.parse(projectDataSchema, dataFromJsonFile);
		return parsedData.map((entity, id) => ({ ...entity, id }));
	} catch (error) {
		handleParseProjectDataError(error);
	}

	return [];
};

export const PARSE_PROJECT_DATA_ERROR_MESSAGE =
	"Project data is invalid, so the Showcase page will show no projects.";

const handleParseProjectDataError = (error: unknown) => {
	console.error(PARSE_PROJECT_DATA_ERROR_MESSAGE, error);
};
