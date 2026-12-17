let scenarios = [];

let storageKey = "cybersafe_data";

let appData = {
    version: 1,
    drafts: {},
    responses: {}
};

// Load scenarios from JSON
function loadScenarios(callback) {

    fetch("data/scenarios.json")
        .then(function(response) {
            if (!response.ok) {
                throw new Error("Unable to load JSON");
            }

            return response.json();
        })
        .then(function(data) {
            scenarios = data;
            callback();
        })
        .catch(function(error) {
            alert("Error loading scenarios.json. Please use Live Server.");
            console.log(error);
        });
}

// Find scenario using ID
function getScenario(id) {

    for (let i = 0; i < scenarios.length; i++) {

        if (scenarios[i].id == id) {
            return scenarios[i];
        }
    }

    return null;
}

// Get saved data
function getAppData() {

    let savedData = localStorage.getItem(storageKey);

    if (savedData != null) {

        try {
            appData = JSON.parse(savedData);
        }
        catch(error) {
            appData = {
                version: 1,
                drafts: {},
                responses: {}
            };
        }
    }

    if (!appData.drafts) {
        appData.drafts = {};
    }

    if (!appData.responses) {
        appData.responses = {};
    }

    return appData;
}

// Save data
function saveAppData() {

    try {
        localStorage.setItem(storageKey, JSON.stringify(appData));
        return true;
    }
    catch(error) {
        alert("Unable to save data. Please check browser storage.");
        return false;
    }
}

// Get scenario status
function getStatus(id) {

    getAppData();

    if (appData.responses[id]) {
        return "Submitted";
    }

    if (appData.drafts[id]) {
        return "Draft";
    }

    return "Unanswered";
}

// Calculate score
function calculateScore(scenario, classification, selectedCues, action) {

    let classificationScore = 0;
    let cueScore = 0;
    let actionScore = 0;

    // Classification marks
    if (classification == scenario.correctClass) {
        classificationScore = 4;
    }

    // Compare selected clues
    let correctCues = scenario.correctCues;

    if (selectedCues.length == correctCues.length) {

        let correct = true;

        for (let i = 0; i < selectedCues.length; i++) {

            if (correctCues.indexOf(selectedCues[i]) == -1) {
                correct = false;
            }
        }

        if (correct) {
            cueScore = 4;
        }
    }

    // Response action marks
    if (action == scenario.correctActionId) {
        actionScore = 2;
    }

    let total = classificationScore + cueScore + actionScore;

    return {
        classificationScore: classificationScore,
        cueScore: cueScore,
        actionScore: actionScore,
        total: total
    };
}

// Calculate overall progress
function getSummary() {

    getAppData();

    let completed = 0;
    let points = 0;

    let categories = {
        "Account Alerts": {completed: 0, points: 0},
        "Parcel Messages": {completed: 0, points: 0},
        "Job Offers": {completed: 0, points: 0},
        "Campus Notices": {completed: 0, points: 0}
    };

    for (let i = 0; i < scenarios.length; i++) {

        let id = scenarios[i].id;

        if (appData.responses[id]) {

            let score = appData.responses[id].score.total;
            let category = scenarios[i].category;

            completed++;
            points += score;

            categories[category].completed++;
            categories[category].points += score;
        }
    }
    let maximum = completed * 10;

    let percentage = 0;

    if (maximum > 0) {
        percentage = Math.round(points / maximum * 1000) / 10;
    }

    return {
        completed: completed,
        points: points,
        maximum: maximum,
        percentage: percentage,
        categories: categories
    };
}