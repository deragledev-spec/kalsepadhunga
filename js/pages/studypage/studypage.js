import {
    setupStudyPageScreen
} from "./studypageLogic.js";

export function renderStudyPage(){
    try{

        setupStudyPageScreen();

    } catch(err) {
        console.log("Error occured while rendering home page || Error : ",err)
    }
}