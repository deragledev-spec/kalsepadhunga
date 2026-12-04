import * as DOM from "./more-menuDOM.js";

// getting listeners func
import {
    setupMoreMenuListeners
} from "./more-menuListeners.js";

export function renderMoreMenuScreen(){

    const screen = DOM.createMoreMenuScreen();

    // setting listeners
    setupMoreMenuListeners(screen);

    return screen

}