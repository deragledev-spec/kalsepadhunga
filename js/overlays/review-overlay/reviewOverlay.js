/* DERAGLE REVIEW PAGE — Main Controller */

import { createReviewPage } from "./reviewOverlayDOM.js";
import { setupReviewListeners } from "./reviewOverlayListeners.js";

export function renderReviewScreen() {
  return setupReviewPage();
}

export function setupReviewPage() {
  const data = createReviewPage();

  setupReviewListeners(data);

  return data.page;
}