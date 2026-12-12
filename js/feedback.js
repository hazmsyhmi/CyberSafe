
var scenarioID = window.location.search.split("=")[1];

var feedbackContent = document.getElementById("feedbackContent");

function displayFeedback() {

    getAppData();

    var scenario = getScenario(scenarioID);

    var response = appData.responses[scenarioID];

    if (scenario == null || !response) {

        feedbackContent.innerHTML = `
            <div class="alert alert-warning">
                No submitted result found.
                <a href="scenario-library.html">Go to Scenario Library</a>
            </div>
        `;

        return;
    }

    var score = response.score;

    var correctCueText = "";

    var selectedCueText = "";

    // Get correct clue descriptions
    for (var i = 0; i < scenario.cues.length; i++) {

        if (scenario.correctCues.indexOf(scenario.cues[i].id) != -1) {

            correctCueText +=
                "<li>" + scenario.cues[i].text + "</li>";
        }
    }

    // Get student's selected clue descriptions
    for (var j = 0; j < scenario.cues.length; j++) {

        if (response.selectedCueIds.indexOf(scenario.cues[j].id) != -1) {

            selectedCueText +=
                "<li>" + scenario.cues[j].text + "</li>";
        }
    }

    if (selectedCueText == "") {
        selectedCueText = "<li>No clues selected</li>";
    }

    if (correctCueText == "") {
        correctCueText = "<li>No suspicious clues expected</li>";
    }

    // Find correct action
    var correctActionText = "";

    var selectedActionText = "";

    for (var k = 0; k < scenario.actions.length; k++) {

        if (scenario.actions[k].id == scenario.correctAction) {
            correctActionText = scenario.actions[k].text;
        }

        if (scenario.actions[k].id == response.actionId) {
            selectedActionText = scenario.actions[k].text;
        }
    }

    var classResult = "Incorrect";

    if (score.classificationScore == 4) {
        classResult = "Correct";
    }

    var cueResult = "Needs Improvement";

    if (score.cueScore == 4) {
        cueResult = "Correct";
    }

    var actionResult = "Incorrect";

    if (score.actionScore == 2) {
        actionResult = "Correct";
    }

    // Find next unanswered scenario
    var nextID = "";

    var currentIndex = -1;

    for (var x = 0; x < scenarios.length; x++) {

        if (scenarios[x].id == scenarioID) {
            currentIndex = x;
        }
    }

    for (var y = 1; y <= scenarios.length; y++) {

        var nextIndex = (currentIndex + y) % scenarios.length;

        if (!appData.responses[scenarios[nextIndex].id]) {

            nextID = scenarios[nextIndex].id;
            break;
        }
    }

    var nextButton = "";

    if (nextID != "") {

        nextButton = `
            <a href="scenario-analysis.html?id=${nextID}"
               class="btn btn-primary">
                Next Scenario →
            </a>
        `;
    }
    else {

        nextButton = `
            <a href="progress.html" class="btn btn-primary">
                View Final Progress
            </a>
        `;
    }

    feedbackContent.innerHTML = `

        <div class="card p-4 mb-4 text-center">

            <h3>${scenario.title}</h3>

            <p class="text-muted">Your learning result</p>

            <div class="score-circle my-4">

                <strong>${score.total}/10</strong>

                <small>Total Points</small>

            </div>

            <h4>${score.total >= 6 ? "Good Effort!" : "Keep Practising!"}</h4>

            <p class="text-muted">
                Review your answers below to improve your understanding.
            </p>

        </div>

        <div class="card p-4 mb-4">

            <h4>Question 1: Classification</h4>

            <p><strong>Your Answer:</strong> ${response.classification}</p>

            <p><strong>Correct Answer:</strong> ${scenario.correctClass}</p>

            <p><strong>Marks:</strong> ${score.classificationScore}/4</p>

            <span class="badge ${score.classificationScore == 4 ? "bg-success" : "bg-danger"}">
                ${classResult}
            </span>

            <hr>

            <h4>Question 2: Suspicious Clues</h4>

            <p><strong>Your Selected Clues:</strong></p>

            <ul>${selectedCueText}</ul>

            <p><strong>Expected Clues:</strong></p>

            <ul>${correctCueText}</ul>

            <p><strong>Marks:</strong> ${score.cueScore}/4</p>

            <span class="badge ${score.cueScore == 4 ? "bg-success" : "bg-danger"}">
                ${cueResult}
            </span>

            <hr>

            <h4>Question 3: Response Action</h4>

            <p><strong>Your Answer:</strong> ${selectedActionText}</p>

            <p><strong>Correct Answer:</strong> ${correctActionText}</p>

            <p><strong>Marks:</strong> ${score.actionScore}/2</p>

            <span class="badge ${score.actionScore == 2 ? "bg-success" : "bg-danger"}">
                ${actionResult}
            </span>

        </div>

        <div class="card p-4 mb-4">

            <h4>Learning Explanation</h4>

            <p>${scenario.explanation}</p>

        </div>

        <div class="d-flex flex-wrap justify-content-between gap-2 mb-5">

            <a href="scenario-library.html" class="btn btn-outline-secondary">
                Back to Library
            </a>

            <a href="progress.html" class="btn btn-outline-primary">
                My Progress
            </a>

            ${nextButton}

        </div>
    `;
}

loadScenarios(function() {
    displayFeedback();
});
