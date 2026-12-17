var scenarioID = window.location.search.split("=")[1];
var feedbackContent = document.getElementById("feedbackContent");

// Make a list of clue texts
function getCueList(scenario, ids) {

    var list = "";

    for (var i = 0; i < scenario.cues.length; i++) {
        if (ids.indexOf(scenario.cues[i].id) != -1) {
            list += "<li>" + scenario.cues[i].text + "</li>";
        }
    }

    return list;
}

// Find action text using the action id
function getActionText(scenario, id) {

    for (var i = 0; i < scenario.actions.length; i++) {
        if (scenario.actions[i].id == id) {
            return scenario.actions[i].text;
        }
    }

    return "";
}

// Green badge for full marks, red badge for the rest
function getBadge(marks, fullMarks) {

    if (marks == fullMarks) {
        return '<span class="badge bg-success">Correct</span>';
    }

    return '<span class="badge bg-danger">Incorrect</span>';
}

// Find the next scenario that is not submitted yet
function getNextID() {

    var currentIndex = 0;

    for (var i = 0; i < scenarios.length; i++) {
        if (scenarios[i].id == scenarioID) {
            currentIndex = i;
        }
    }

    // after the current scenario
    for (var j = currentIndex + 1; j < scenarios.length; j++) {
        if (!appData.responses[scenarios[j].id]) {
            return scenarios[j].id;
        }
    }

    // from the beginning
    for (var k = 0; k < currentIndex; k++) {
        if (!appData.responses[scenarios[k].id]) {
            return scenarios[k].id;
        }
    }

    return "";
}

function displayFeedback() {

    getAppData();

    var scenario = getScenario(scenarioID);
    var response = appData.responses[scenarioID];

    if (scenario == null || !response) {
        feedbackContent.innerHTML = '<div class="alert alert-warning">No submitted result found. <a href="scenario-library.html">Go to Scenario Library</a></div>';
        return;
    }

    var score = response.score;

    var selectedCueText = getCueList(scenario, response.selectedCueIds);
    var correctCueText = getCueList(scenario, scenario.correctCues);

    if (selectedCueText == "") {
        selectedCueText = "<li>No clues selected</li>";
    }

    if (correctCueText == "") {
        correctCueText = "<li>No suspicious clues expected</li>";
    }

    var message = "Keep Practising!";

    if (score.total >= 6) {
        message = "Good Effort!";
    }

    var nextID = getNextID();
    var nextButton = '<a href="progress.html" class="btn btn-primary">View Final Progress</a>';

    if (nextID != "") {
        nextButton = '<a href="scenario-analysis.html?id=' + nextID + '" class="btn btn-primary">Next Scenario →</a>';
    }

    var html = "";

    // Score
    html += '<div class="card border border-2 mb-4">';
    html += '<div class="card-body text-center">';
    html += '<h2 class="h4">' + scenario.title + '</h2>';
    html += '<p class="display-4 fw-bold mb-0">' + score.total + ' / 10</p>';
    html += '<p class="text-muted">Total Points</p>';
    html += '<p class="fs-5 mb-0">' + message + '</p>';
    html += '</div></div>';

    // Answers table
    html += '<h2 class="h5">Your answers compared with the correct answers</h2>';
    html += '<div class="table-responsive mb-4">';
    html += '<table class="table table-bordered align-middle">';
    html += '<thead class="table-light"><tr>';
    html += '<th>Question</th><th>Your Answer</th><th>Correct Answer</th><th>Marks</th>';
    html += '</tr></thead>';
    html += '<tbody>';

    html += '<tr>';
    html += '<td><strong>1. Classification</strong></td>';
    html += '<td>' + response.classification + '</td>';
    html += '<td>' + scenario.correctClass + '</td>';
    html += '<td>' + score.classificationScore + ' / 4<br>' + getBadge(score.classificationScore, 4) + '</td>';
    html += '</tr>';

    html += '<tr>';
    html += '<td><strong>2. Clues</strong></td>';
    html += '<td><ul class="mb-0 ps-3">' + selectedCueText + '</ul></td>';
    html += '<td><ul class="mb-0 ps-3">' + correctCueText + '</ul></td>';
    html += '<td>' + score.cueScore + ' / 4<br>' + getBadge(score.cueScore, 4) + '</td>';
    html += '</tr>';

    html += '<tr>';
    html += '<td><strong>3. Action</strong></td>';
    html += '<td>' + getActionText(scenario, response.actionId) + '</td>';
    html += '<td>' + getActionText(scenario, scenario.correctAction) + '</td>';
    html += '<td>' + score.actionScore + ' / 2<br>' + getBadge(score.actionScore, 2) + '</td>';
    html += '</tr>';

    html += '</tbody>';
    html += '</table>';
    html += '</div>';

    // Explanation
    html += '<div class="card border border-2 mb-4">';
    html += '<div class="card-body">';
    html += '<h2 class="h5">Explanation</h2>';
    html += '<p class="mb-0">' + scenario.explanation + '</p>';
    html += '</div></div>';

    // Buttons
    html += '<div class="d-flex flex-wrap justify-content-between gap-2 mb-5">';
    html += '<a href="scenario-library.html" class="btn btn-outline-secondary">Back to Library</a>';
    html += '<a href="progress.html" class="btn btn-outline-primary">My Progress</a>';
    html += nextButton;
    html += '</div>';

    feedbackContent.innerHTML = html;
}

loadScenarios(function() {
    displayFeedback();
});
