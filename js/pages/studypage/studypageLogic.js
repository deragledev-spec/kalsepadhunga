
/* ------------------------------------------------------------
    IMPORTS
------------------------------------------------------------ */

// Importing get papers function from homeApi.js
import {
    getPapers
} from "../../api/homeApi.js";

// Getting listeners function
import {
    setStudyPageListeners
} from "./studypageListeners.js";


/* ------------------------------------------------------------
    CLASS DATA
------------------------------------------------------------ */

const classData = {

    "8": {
        subjects: [
            "ENGLISH",
            "HINDI",
            "KASHMIRI",
            "MATHEMATICS",
            "SCIENCE",
            "SOCIAL SCIENCE",
            "URDU"
        ],

        years: [
            "2024", "2023", "2022", "2021",
            "2019", "2018", "2017", "2016"
        ]
    },

    "10": {
        subjects: [
            "AUTOMOTIVE",
            "BEAUTY AND WELLNESS",
            "ELECTRONICS AND HARDWARE",
            "ENGLISH",
            "ENVIRONMENTAL SCIENCE",
            "HEALTH CARE",
            "HINDI",
            "IT ITES",
            "MATHEMATICS",
            "MATHEMATICS 8003 B",
            "SCIENCE",
            "SCIENCE 1",
            "SCIENCE 1 PHYSICS AND CHEMISTRY",
            "SCIENCE 2 LIFE SCIENCE",
            "SOCIAL SCIENCE",
            "SOCIAL SCIENCE 2 GEOGRAPHY",
            "SOCIAL STUDIES 1",
            "SOCIAL STUDIES 2 GEOGRAPHY",
            "URDU"
        ],

        years: [
            "2026", "2025", "2024", "2023",
            "2022", "2021", "2020", "2019",
            "2018", "2017", "2016", "2015",
            "2014", "2013", "2012", "2011"
        ]
    },

    "11": {
        subjects: [
            "ACCOUNTANCY",
            "AGRICULTURE",
            "BIOCHEMISTRY",
            "BIOLOGY BOTANY",
            "BIOLOGY ZOOLOGY",
            "BIOTECHNOLOGY",
            "BUSINESS STUDIES",
            "CHEMISTRY",
            "COMPUTER SCIENCE",
            "ECONOMICS",
            "EDUCATION",
            "ELECTRONICS AND HARDWARE",
            "ENGLISH",
            "ENTREPRENEURSHIP",
            "ENVIRONMENTAL SCIENCE",
            "FUNCTIONAL ENGLISH",
            "GEOGRAPHY",
            "GEOLOGY",
            "HEALTH CARE",
            "HINDI",
            "HISTORY",
            "INFORMATION PRACTICE",
            "INFORMATION PRACTICES",
            "IT ITES",
            "MATHEMATICS",
            "MEDIA AND ENTERTAINMENT",
            "PERSIAN",
            "PHYSICAL EDUCATION",
            "PHYSICAL EDUCATION AND SPORTS",
            "PHYSICS",
            "PHYSIS",
            "POLITICAL SCIENCE",
            "RETAIL",
            "SOCIOLOGY",
            "STATISTICS",
            "TELECOMMUNICATION",
            "TOURISM AND HOSPITALITY",
            "TRAVEL TOURISM",
            "URDU",
            "ZOOLOGY"
        ],

        years: [
            "2026", "2025", "2024", "2023",
            "2022", "2021", "2020", "2019",
            "2018", "2017"
        ]
    },

    "12": {
        subjects: [
            "ACCOUNTANCY",
            "AGRICULTURE ORGANIC GROWER",
            "APPAREL MADE UPS AND HOME FURNISHING",
            "ARABIC",
            "BIOCHEMISTRY",
            "BIOLOGY",
            "BIOLOGY BOTANY",
            "BIOLOGY ZOOLOGY",
            "BOTANY",
            "BIOTECHNOLOGY",
            "BUSINESS MATHEMATICS",
            "BUSINESS STUDIES",
            "CHEMISTRY",
            "CHEMISTRY 81018 Q",
            "COMPUTER SCIENCE",
            "DOGRI",
            "ECONOMICS",
            "EDUCATION",
            "ELECTRONICS",
            "ELECTRONICS AND HARDWARE",
            "ENGLISH",
            "ENGLISH 1700 C",
            "ENTREPRENEURSHIP",
            "ENVIRONMENTAL SCIENCE",
            "FUNCTIONAL ENGLISH",
            "GEOGRAPHY",
            "GEOLOGY",
            "HEALTH CARE",
            "HINDI",
            "HISTORY",
            "INFORMATION PRACTICE",
            "ISLAMIC STUDIES",
            "IT ITES",
            "MATHEMATICS",
            "PERSIAN",
            "PHYSICAL EDUCATION",
            "PHYSICS",
            "PHYSICS P1",
            "PHYSICS P2",
            "PHYSICS P3",
            "POLITICAL SCIENCE",
            "PSYCHOLOGY",
            "RETAIL",
            "SOCIOLOGY",
            "STATISTICS",
            "TOURISM AND HOSPITALITY",
            "URDU",
            "ZOOLOGY BIOLOGY"
        ],

        years: [
            "2026", "2025", "2024", "2023",
            "2022", "2021", "2020", "2019",
            "2018", "2017", "2016", "2015",
            "2014", "2013", "2012", "2011",
            "2010", "2009", "2008"
        ]
    }

};


/* ------------------------------------------------------------
    ACCESSING ALL THE DOM ELEMENTS
------------------------------------------------------------ */

const pyqForm = document.getElementById("pyqForm");

const classFilter = document.getElementById("classFilter");
const subjectFilter = document.getElementById("subjectFilter");
const yearFilter = document.getElementById("yearFilter");

const searchButton = document.getElementById("searchButton");
const searchButtonText = document.querySelector(".search-button-text");

const resultsContainer = document.getElementById("resultsContainer");
const resultsCount = document.getElementById("resultsCount");
const resultsSubtitle = document.getElementById("resultsSubtitle");


/* ------------------------------------------------------------
    INITIALIZING STUDY PAGE
------------------------------------------------------------ */

export function setupStudyPageScreen() {

    // Initial dropdown population
    populateSubjects();
    populateYears();

    // Updating subjects and years whenever class changes
    classFilter.addEventListener("change", () => {
        populateSubjects();
        populateYears();
    });

    // Form submission event
    pyqForm.addEventListener("submit", searchPapers);

    // Setup utility listeners
    setStudyPageListeners();

}


/* ------------------------------------------------------------
    SUBJECTS OPTIONS
------------------------------------------------------------ */

function populateSubjects() {

    // Removing existing subject options
    subjectFilter.innerHTML = "";

    // Getting selected class data
    const selectedClassData = classData[classFilter.value];

    // Checking if class data exists
    if (!selectedClassData) {
        console.error("No subject data found for selected class.");
        return;
    }

    // Creating All option
    const allOption = document.createElement("option");

    allOption.value = "ALL";
    allOption.textContent = "All";

    subjectFilter.appendChild(allOption);

    // Creating subject options
    selectedClassData.subjects.forEach(subject => {

        const option = document.createElement("option");

        option.value = subject;
        option.textContent = subject;

        subjectFilter.appendChild(option);

    });

}


/* ------------------------------------------------------------
    YEAR OPTIONS
------------------------------------------------------------ */

function populateYears() {

    // Removing existing year options
    yearFilter.innerHTML = "";

    // Getting selected class data
    const selectedClassData = classData[classFilter.value];

    // Checking if class data exists
    if (!selectedClassData) {
        console.error("No year data found for selected class.");
        return;
    }

    // Creating All option
    const allOption = document.createElement("option");

    allOption.value = "ALL";
    allOption.textContent = "All";

    yearFilter.appendChild(allOption);

    // Creating year options
    selectedClassData.years.forEach(year => {

        const option = document.createElement("option");

        option.value = year;
        option.textContent = year;

        yearFilter.appendChild(option);

    });

}


/* ------------------------------------------------------------
    UI HELPERS
------------------------------------------------------------ */

function showLoading() {

    resultsContainer.innerHTML = `
        <div class="loading-indicator">
            <div class="loading-spinner"></div>
            Finding available papers...
        </div>
    `;

    resultsCount.textContent = "Loading...";
    resultsSubtitle.textContent = "Searching the database";

    // Disabling search button
    searchButton.disabled = true;
    searchButtonText.textContent = "Searching...";

}


function showEmptyState(title, message, isError = false) {

    resultsContainer.innerHTML = "";

    const wrapper = document.createElement("div");
    wrapper.className = `empty-state${isError ? " error" : ""}`;

    const icon = document.createElement("div");
    icon.className = "empty-icon";
    icon.textContent = isError ? "!" : "⌕";

    const heading = document.createElement("h3");
    heading.textContent = title;

    const description = document.createElement("p");
    description.textContent = message;

    wrapper.append(icon, heading, description);
    resultsContainer.appendChild(wrapper);

    resultsCount.textContent = "0 papers";

}


function updateSearchButton() {

    searchButton.disabled = false;
    searchButtonText.textContent = "Find Papers";

}


/* ------------------------------------------------------------
    RESULT CARD
------------------------------------------------------------ */

function createPaperCard(paper) {

    const card = document.createElement("article");
    card.className = "paper-card";

    // Information section
    const info = document.createElement("div");
    info.className = "paper-info";

    const subject = document.createElement("h3");
    subject.className = "paper-subject";
    subject.textContent = paper.subject || "Question Paper";

    // Metadata
    const meta = document.createElement("div");
    meta.className = "paper-meta";

    const board = document.createElement("span");
    board.textContent = paper.board || "JKBOSE";

    const className = document.createElement("span");
    className.textContent = `Class ${paper.class}`;

    const year = document.createElement("span");
    year.className = "paper-year";
    year.textContent = paper.year;

    meta.append(board, className, year);
    info.append(subject, meta);

    // Original source page link
    const link = document.createElement("a");

    link.className = "view-paper-button";
    link.textContent = "View Paper →";

    // Only allow valid HTTP(S) URLs
    try {

        const parsedURL = new URL(paper.url);

        if (!["http:", "https:"].includes(parsedURL.protocol)) {
            throw new Error("Invalid URL");
        }

        link.href = parsedURL.href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

    } catch {

        link.removeAttribute("href");
        link.removeAttribute("target");
        link.textContent = "Link unavailable";
        link.style.opacity = "0.6";
        link.style.pointerEvents = "none";

    }

    card.append(info, link);

    return card;

}



/* ------------------------------------------------------------
    DISPLAY RESULTS
------------------------------------------------------------ */

function displayResults(papers) {

    resultsContainer.innerHTML = "";


    // Checking if papers are available
    if (!Array.isArray(papers) || papers.length === 0) {

        showEmptyState(
            "No papers found",
            "We couldn't find papers matching these filters. Try another subject or year."
        );

        resultsSubtitle.textContent = "Try changing your search filters.";

        return;

    }


    // Sort newest year first without mutating original array
    const sortedPapers = [...papers].sort(
        (a, b) => Number(b.year) - Number(a.year)
    );


    const fragment = document.createDocumentFragment();


    // Determine advertisement position
    // 1–3 papers: after the last paper
    // 4+ papers: after the third paper
    const adPosition = Math.min(2, sortedPapers.length - 1);


    sortedPapers.forEach((paper, index) => {

        const card = createPaperCard(paper);

        fragment.appendChild(card);


        // // Showing advertisement at the selected position
        // if (index === adPosition) {

        //     // Advertisement wrapper
        //     const adWrapper = document.createElement("div");

        //     adWrapper.className = "study-ad-slot";


        //     // Advertisement label
        //     const adLabel = document.createElement("p");

        //     adLabel.className = "study-ad-label";

        //     adLabel.textContent = "Advertisement";


        //     // Advertisement container
        //     const adContainer = document.createElement("div");

        //     adContainer.id = "container-c86b7ee32259c541c9d0bd82f32f38df";


        //     adWrapper.append(adLabel, adContainer);


        //     // Adsterra banner configuration
        //     window.atOptions = {
        //         key: "486a812c6d11de669897314aeb12c49a",
        //         format: "iframe",
        //         height: 250,
        //         width: 300,
        //         params: {}
        //     };


        //     // Loading Adsterra script
        //     const adScript = document.createElement("script");

        //     adScript.setAttribute("data-cfasync", "false");

        //     adScript.src =
        //         "https://bauval.org/22/486a812c6d11de669897314aeb12c49a";


        //     adWrapper.appendChild(adScript);


        //     // Adding advertisement to results
        //     fragment.appendChild(adWrapper);

        // }

    });


    resultsContainer.appendChild(fragment);


    resultsCount.textContent =
        `${sortedPapers.length} ${sortedPapers.length === 1 ? "paper" : "papers"}`;


    resultsSubtitle.textContent =
        "Question papers matching your search.";

}



/* ------------------------------------------------------------
    SEARCH PAPERS
------------------------------------------------------------ */

async function searchPapers(event) {

    event.preventDefault();

    // Getting selected filter values
    const selectedClass = classFilter.value;

    const selectedSubject = subjectFilter.value.trim().toUpperCase();

    const selectedYear = yearFilter.value.trim().toUpperCase();

    // Showing loading state
    showLoading();

    try {

        // Fetching papers from backend
        const papers = await getPapers(
            selectedClass,
            selectedSubject,
            selectedYear
        );

        // Checking API response
        if (!Array.isArray(papers)) {
            throw new Error("Invalid response received from server.");
        }

        // Displaying results
        displayResults(papers);

    } catch (error) {

        console.error("PYQ search error:", error);

        showEmptyState(
            "Unable to load papers",
            "Something went wrong while connecting to KalSePadhunga. Please try again.",
            true
        );

        resultsSubtitle.textContent = "Connection problem";

    } finally {

        // Restoring search button
        updateSearchButton();

    }

}
