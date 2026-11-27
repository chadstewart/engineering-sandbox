const SITE_TITLE = "The Engineering Sandbox";

/**
 * Sets the document title to "The Engineering Sandbox | <newTitle>", or just
 * "The Engineering Sandbox" when no title is given.
 */
export const updateTitle = (newTitle = "") => {
	document.title = newTitle ? `${SITE_TITLE} | ${newTitle}` : SITE_TITLE;
};
