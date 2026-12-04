//https://deragle.onrender.com
const API_BASE = "https://deragle.onrender.com";

export async function getPapers(
    selectedClass,
    selectedSubject,
    selectedYear
) {

    // PYQ ENDPOINT
    const PYQ_ENDPOINT = `${API_BASE}/study/pyqs`;

    const params = new URLSearchParams({
        class: selectedClass
    });

    // Add subject only when a specific subject is selected
    if (selectedSubject && selectedSubject !== "ALL") {
        params.set("subject", selectedSubject);
    }

    // Add year only when a specific year is selected
    if (selectedYear && selectedYear !== "ALL") {
        params.set("year", selectedYear);
    }

    // FINAL URL
    const finalUrl = `${PYQ_ENDPOINT}?${params.toString()}`;

    try {

        const response = await fetch(finalUrl);

        if (!response.ok) {
            throw new Error(`PYQ request failed: ${response.status}`);
        }

        const data = await response.json();

        // Supports direct array or common wrapped responses
        const papers = Array.isArray(data)
            ? data
            : Array.isArray(data.results)
                ? data.results
                : Array.isArray(data.data)
                    ? data.data
                    : [];

        return papers;

    } catch (error) {

        console.error("Error occurred while fetching papers:", error);

        throw error;

    }

}


export async function getSubjects(_class){
    
    try{

        const response = await fetch(
            `${API_BASE}/study/pyqs/sublist?class=${_class}`
        );
    
        if (!response.ok) {
            throw new Error(`Subject list request failed: ${response.status}`);
        }
    
        const subjects = await response.json();

        return subjects;

    } catch (err) {

        console.log(`Error occured while fetching subjects || Error : ${err}`)

    }
}