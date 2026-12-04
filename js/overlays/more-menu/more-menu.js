/* KALSEPADHUNGA MORE MENU — Screen Renderer */
import * as DOM from "./more-menuDOM.js";

import {
  initializeTheme
} from "./more-menuLogic.js";

import {
  setupMoreMenuListeners
} from "./more-menuListeners.js";


export function renderMoreMenuScreen() {

    // Initialize saved theme

    const activeTheme = initializeTheme();

    // Create DOM

    const screen = DOM.createMoreMenuScreen();

    // Display active theme

    DOM.updateThemeCard(screen, activeTheme);

    // Setup event listeners

    setupMoreMenuListeners(screen);

    return screen;
}
