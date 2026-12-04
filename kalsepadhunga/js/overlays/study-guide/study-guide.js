import {
    setupStudyGuideScreen
} from "./study-guideLogic.js";

export function renderStudyGuideOverlay() {
    const studyGuideScreen = setupStudyGuideScreen();

    return studyGuideScreen;
}