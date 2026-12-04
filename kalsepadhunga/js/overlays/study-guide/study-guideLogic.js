import {
    createStudyGuidePage
} from "./study-guideDOM.js";

import {
    setupStudyGuideListeners
} from "./study-guideListeners.js";

export function setupStudyGuideScreen() {
    const screen = createStudyGuidePage();

    // setting up listeners
    setupStudyGuideListeners(screen);

    return screen;
}