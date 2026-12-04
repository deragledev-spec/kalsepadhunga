// GETTING OVERLAY MANAGER
import {
    getOverlaysManager
} from "../../managers/overlayManager.js";

// GETTING MORE MENU OVERLAY 
import {
    renderMoreMenuScreen
} from "../../overlays/more-menu/more-menuLogic.js";

// GETTING STUDY GUIDE OVERLAY
import {
    renderStudyGuideOverlay
} from "../../overlays/study-guide/study-guide.js";

const overlayManager = getOverlaysManager();

export function setStudyPageListeners(){
    console.log("listenrs adding");
    // setting menu btn listener
    setMenuBtnListener();

    // setting search btn listener
    setSearchBtnListener();

    // setting study guide btn listener
    setStudyGuideBtnListener();

}

function setMenuBtnListener(){
    const menuBtn = document.querySelector(".study-header-menu-btn");

    const mainScreen = document.querySelector(".study-page");
    
    menuBtn.addEventListener("click",()=>{        
        overlayManager.open(null,renderMoreMenuScreen,mainScreen)
    })
}

function setStudyGuideBtnListener(){
    const studyGuideBtn = document.querySelector(".study-guide-trigger");

    const mainScreen = document.querySelector(".study-page");

    studyGuideBtn.addEventListener("click", () => {
        overlayManager.open(null, renderStudyGuideOverlay, mainScreen);
    });
}

// LISTENERS FOR AUTOMATIC SCROLL WHEN TAP ON SEARCH BTN 
function setSearchBtnListener(){
    const searchBtn = document.querySelector("#searchButton");

    searchBtn.addEventListener("click", () => {
        window.scrollBy({
            top: window.innerHeight * 0.5,
            behavior: "smooth"
        });
    });
}