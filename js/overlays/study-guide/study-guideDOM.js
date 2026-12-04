
/* ============================================================
   KALSEPADHUNGA — STUDY GUIDE UI
   DOM Creation Functions
============================================================ */


/* =========================================
   1. HEADER
========================================= */

export function createStudyGuideHeader(onBack) {

    const header = document.createElement("header");
    header.className = "more-menu__header";

    const button = document.createElement("button");

    button.className = "more-menu__back";
    button.type = "button";

    button.setAttribute("aria-label", "Go back");

    button.innerHTML = `
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
        >
            <path d="m15 18-6-6 6-6"></path>
        </svg>
    `;


    const headerCopy = document.createElement("div");
    headerCopy.className = "more-menu__header-copy";

    headerCopy.innerHTML = `
        <h1>Study Guide</h1>
    `;


    button.addEventListener("click", () => {
        onBack?.();
    });


    header.append(
        button,
        headerCopy
    );

    return header;
}


/* =========================================
   2. STUDY GUIDE CONTENT
========================================= */

export function createStudyGuideContent() {

    const section = document.createElement("section");

    section.className = "study-guide";

    section.setAttribute(
        "aria-labelledby",
        "studyGuideTitle"
    );


    section.innerHTML = `

        <!-- INTRODUCTION -->

        <div class="study-guide__header">

            <div>

                <span class="study-guide__eyebrow">
                    STUDY GUIDE
                </span>

                <h2 id="studyGuideTitle">
                    Everything you need to know
                </h2>

                <p>
                    A quick guide to finding and using JKBOSE
                    previous year papers.
                </p>

            </div>

        </div>


        <!-- AVAILABLE CLASSES -->

        <div class="study-guide__section">

            <h3>What can you find here?</h3>

            <p>
                KalSePadhunga helps you discover JKBOSE previous year
                question papers for the following classes:
            </p>


            <div class="study-guide__classes">

                <div class="study-guide__class">
                    <strong>Class 8</strong>
                    <span>Previous year papers</span>
                </div>

                <div class="study-guide__class">
                    <strong>Class 10</strong>
                    <span>Previous year papers</span>
                </div>

                <div class="study-guide__class">
                    <strong>Class 11</strong>
                    <span>Previous year papers</span>
                </div>

                <div class="study-guide__class">
                    <strong>Class 12</strong>
                    <span>Previous year papers</span>
                </div>

            </div>


            <p class="study-guide__note">
                Available subjects and years may differ depending on
                the class and the papers currently listed on the platform.
            </p>

        </div>


        <!-- HOW TO USE -->

        <div class="study-guide__section">

            <h3>How to find your question papers</h3>

            <ol class="study-guide__steps">

                <li>
                    <strong>Select your class</strong>

                    <p>
                        Choose Class 8, 10, 11 or 12.
                    </p>
                </li>


                <li>
                    <strong>Select a subject</strong>

                    <p>
                        Choose a specific subject or select All to explore
                        papers across available subjects.
                    </p>
                </li>


                <li>
                    <strong>Select a year</strong>

                    <p>
                        Choose a particular year or All years to explore
                        the available papers.
                    </p>
                </li>


                <li>
                    <strong>Find Papers</strong>

                    <p>
                        Tap the Find Papers button to see matching
                        question papers.
                    </p>
                </li>


                <li>
                    <strong>Open your paper</strong>

                    <p>
                        Select a paper to visit its original source page.
                    </p>
                </li>

            </ol>

        </div>


        <!-- MISSING PAPERS -->

        <div class="study-guide__section">

            <h3>Can't find a question paper?</h3>

            <p>
                Don't worry. Not every subject or year may have a paper
                listed yet. Before reporting it, try these steps:
            </p>


            <ul class="study-guide__list">

                <li>
                    Check whether you selected the correct class.
                </li>

                <li>
                    Try selecting All subjects or All years to broaden
                    your search.
                </li>

                <li>
                    Check another year if the paper is not available
                    for your selected year.
                </li>

                <li>
                    If the paper is still missing, let us know through
                    the feedback page.
                </li>

            </ul>

        </div>


        <!-- PROBLEMS -->

        <div class="study-guide__section">

            <h3>Found a problem?</h3>

            <p>
                Help us improve KalSePadhunga by reporting issues such as:
            </p>


            <ul class="study-guide__list">

                <li>
                    A paper link is broken or not opening.
                </li>

                <li>
                    A paper is listed under the wrong subject or year.
                </li>

                <li>
                    Search results are incorrect or missing.
                </li>

                <li>
                    Any other technical issue on the Study page.
                </li>

            </ul>

        </div>


        <!-- FEEDBACK -->

        <div class="study-guide__feedback">

            <div>

                <span class="study-guide__eyebrow">
                    HELP US IMPROVE
                </span>

                <h3>Your feedback matters.</h3>

                <p>
                    Have a suggestion, want to request a new feature,
                    or found a missing paper or subject?
                    Share your thoughts with us.
                </p>

            </div>


            <button
                type="button"
                class="study-guide__feedback-btn"
                data-screen="review"
            >

                Share Feedback

                <span aria-hidden="true">→</span>

            </button>

        </div>

    `;


    return section;
}


/* =========================================
   3. COMPLETE STUDY GUIDE PAGE
========================================= */

export function createStudyGuidePage(onBack) {

    const page = document.createElement("div");

    page.className = "study-guide-page";


    const header = createStudyGuideHeader(onBack);

    const content = createStudyGuideContent();


    page.append(
        header,
        content
    );


    return page;
}
