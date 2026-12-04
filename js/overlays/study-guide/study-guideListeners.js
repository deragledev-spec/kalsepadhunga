// GETTING OVERLAY MANAGER
import {
    getOverlaysManager
} from "../../managers/overlayManager.js";

const overlayManager = getOverlaysManager();

export function setupStudyGuideListeners(screen) {

    const backBtn = screen.querySelector(".more-menu__back");

    if(!backBtn){
        console.error("back button not found in study guide screen");
        return;
    }

    backBtn.addEventListener("click", () => {
        overlayManager.close();
    });

}