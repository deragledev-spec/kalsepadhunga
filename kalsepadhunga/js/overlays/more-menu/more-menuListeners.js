// GETTING OVERLAY MANAGER
import {
    getOverlaysManager
} from "../../managers/overlayManager.js";

import {
    switchTheme
} from "./more-menuDOM.js";

// Get the Review page
import {
    renderReviewScreen
} from "../review-overlay/reviewOverlay.js";


const overlayManager = getOverlaysManager();

export function setupMoreMenuListeners(screen){

    backEvent(screen); // backevent

    goToAboutPage(screen); // about page event

    goToContactPage(screen); // Contact page event

    goToPrivacyPage(screen); // Privacy page event

    setupThemeSwitching(screen); // Theme switching event

    goToReviewPage(screen); // review page event

}

// Theme switching event
function setupThemeSwitching(screen){
    const themeCard = screen.querySelector(".theme-menu__card");    

    if (!themeCard) {
        console.error("Theme card not found in the more menu screen.");
        return;
    }
    themeCard.addEventListener("click",()=>{
        switchTheme();
    })
}

// Privacy page event
function goToPrivacyPage(screen){
    const contactBtn = screen.querySelector(".privacy-menu__card");

    contactBtn.addEventListener("click",()=>{
        window.location.href = "/privacy.html";
    })
}

// Contact page event
function goToContactPage(screen){
    const contactBtn = screen.querySelector(".contact-menu__card");

    contactBtn.addEventListener("click",()=>{
        window.location.href = "/contact.html";
    })
}

// about page event
function goToAboutPage(screen){
    const aboutBtn = screen.querySelector(".about-menu__card");

    aboutBtn.addEventListener("click",()=>{
        window.location.href = "/about.html";
    })
}

// review page event 
function goToReviewPage(screen){
    const reviewBtn = screen.querySelector(".review-menu__card");

    const mainScreen = document.querySelector(".study-page");

    reviewBtn.addEventListener("click",()=>{

        try{
            overlayManager.open(null,renderReviewScreen,mainScreen);
            console.log("Review screen opened successfully.");
        } catch(err){
            console.error("Error opening review screen:", err);
        }


    })
}

// setting backevent
function backEvent(screen){
    const btn = screen.querySelector(".more-menu__back");

    btn.addEventListener("click",()=>{
        overlayManager.close();
    })
}