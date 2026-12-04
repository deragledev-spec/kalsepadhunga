// Get the overlay manager 
import {
    getOverlaysManager
} from "../../managers/overlayManager.js";

// initilize the overlay manager
const overlayManager = getOverlaysManager();

/* KALSEPADHUNGA REVIEW PAGE — Event Listeners */

import {
    setStatus,
    clearStatus,
    createReviewPayload
} from "./reviewOverlayLogic.js";

import {
    postServer
} from "../../api/reviewApi.js";


/* =========================================
   MAIN LISTENER SETUP
========================================= */

export function setupReviewListeners(data) {

    const {
        page,
        form,
        name,
        nameCounter,
        type,
        message,
        messageCounter,
        submit,
        status
    } = data;

    // Setup character counters
    setupCharacterCounter(name, nameCounter, status);
    setupCharacterCounter(message, messageCounter, status);

    // Setup feedback type listener
    setupFeedbackTypeListener(type, status);

    // Setup form submission
    setupFormSubmission(data);

    // Setup back button listener
    setupBackListener(page);

    console.log("KALSEPADHUNGA REVIEW — LISTENERS INITIALIZED");
}


/* =========================================
   CHARACTER COUNTER
========================================= */

function setupCharacterCounter(input, counter, status) {

    input.addEventListener("input", () => {

        // Update character count
        counter.textContent =
            `${input.value.length}/${input.maxLength}`;

        // Clear previous status message
        if (status.classList.contains("is-visible")) {
            clearStatus(status);
        }

    });

}


/* =========================================
   FEEDBACK TYPE LISTENER
========================================= */

function setupFeedbackTypeListener(type, status) {

    type.addEventListener("change", () => {

        // Clear previous status message
        clearStatus(status);

    });

}


/* =========================================
   FORM SUBMISSION LISTENER
========================================= */

function setupFormSubmission(data) {

    const { form } = data;

    form.addEventListener("submit", async (event) => {

        await submitReview(event, data);

    });

}


/* =========================================
   SUBMIT REVIEW
========================================= */

async function submitReview(event, data) {

    event.preventDefault();

    const {
        name,
        type,
        message,
        submit,
        status
    } = data;

    // Create feedback payload
    const payload = createReviewPayload({
        name,
        type,
        message
    });


    // Validate feedback message
    if (!validateReviewMessage(payload.message, message, status)) {
        return;
    }


    // Disable button and show loading text
    const originalText = setSubmitLoading(submit);


    try {

        // Send feedback to backend
        await postServer(payload);

        console.log("KALSEPADHUNGA FEEDBACK — SENT SUCCESSFULLY");

        // Show success message
        setStatus(
            status,
            "Thank you! Your feedback has been submitted successfully.",
            "success"
        );

        // Reset form fields and counters
        resetReviewForm(data);


    } catch (error) {

        console.error(
            "KALSEPADHUNGA FEEDBACK — SUBMISSION FAILED:",
            error
        );

        // Show error message
        setStatus(
            status,
            "Something went wrong while submitting your feedback. Please try again.",
            "error"
        );

    } finally {

        // Restore submit button
        restoreSubmitButton(submit, originalText);

    }

}


/* =========================================
   MESSAGE VALIDATION
========================================= */

function validateReviewMessage(messageValue, messageField, status) {

    if (!messageValue) {

        setStatus(
            status,
            "Please share your feedback first.",
            "error"
        );

        messageField.focus();

        console.warn("KALSEPADHUNGA FEEDBACK — EMPTY MESSAGE");

        return false;
    }

    return true;
}


/* =========================================
   SUBMIT BUTTON LOADING
========================================= */

function setSubmitLoading(submit) {

    submit.disabled = true;

    const submitText = submit.querySelector("span");

    const originalText = submitText.textContent;

    submitText.textContent = "Submitting...";

    return originalText;
}


/* =========================================
   RESTORE SUBMIT BUTTON
========================================= */

function restoreSubmitButton(submit, originalText) {

    submit.disabled = false;

    const submitText = submit.querySelector("span");

    submitText.textContent = originalText;

}


/* =========================================
   RESET REVIEW FORM
========================================= */

function resetReviewForm(data) {

    const {
        name,
        nameCounter,
        type,
        message,
        messageCounter
    } = data;


    // Clear input fields
    name.value = "";
    message.value = "";


    // Reset character counters
    nameCounter.textContent = `0/${name.maxLength}`;

    messageCounter.textContent = `0/${message.maxLength}`;


    // Reset feedback type
    type.selectedIndex = 0;

    console.log("KALSEPADHUNGA REVIEW — FORM RESET");

}


/* =========================================
   BACK EVENT LISTENER
========================================= */
function setupBackListener(page) {

    const backBtn = page.querySelector(
        ".review-page__header-back-btn"
    );

    backBtn.addEventListener("click", () => {
        overlayManager.close();
    })
}