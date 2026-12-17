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

    if (list == "") {
        list = "<li>No clues</li>";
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

// Show Correct (green) or Incorrect (red)
function showBadge(id, marks, fullMarks) {

    var badge = document.getElementById(id);

    if (marks == fullMarks) {
        badge.className = "badge bg-success";
        badge.textContent = "Correct";
    }
    else {
        badge.className = "badge bg-danger";
        badge.textContent = "Incorrect";
    }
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
        document.getElementById("noResult").style.display = "block";
        return;
    }

    var score = response.score;

    // Score
    document.getElementById("title").textContent = scenario.title;
    document.getElementById("total").textContent = score.total;

    if (score.total >= 6) {
        document.getElementById("message").textContent = "Good Effort!";
    }
    else {
        document.getElementById("message").textContent = "Keep Practising!";
    }

    // Question 1
    document.getElementById("yourClass").textContent = response.classification;
    document.getElementById("correctClass").textContent = scenario.correctClass;
    document.getElementById("classMarks").textContent = score.classificationScore;
    showBadge("classBadge", score.classificationScore, 4);

    // Question 2
    document.getElementById("yourCues").innerHTML = getCueList(scenario, response.selectedCueIds);
    document.getElementById("correctCues").innerHTML = getCueList(scenario, scenario.correctCues);
    document.getElementById("cueMarks").textContent = score.cueScore;
    showBadge("cueBadge", score.cueScore, 4);

    // Question 3
    document.getElementById("yourAction").textContent = getActionText(scenario, response.actionId);
    document.getElementById("correctActionId").textContent = getActionText(scenario, scenario.correctActionId);
    document.getElementById("actionMarks").textContent = score.actionScore;
    showBadge("actionBadge", score.actionScore, 2);

    // Explanation
    document.getElementById("explanation").textContent = scenario.explanation;

    // Next button
    var nextID = getNextID();

    if (nextID != "") {
        document.getElementById("nextButton").href = "scenario-analysis.html?id=" + nextID;
        document.getElementById("nextButton").textContent = "Next Scenario →";
    }

    feedbackContent.style.display = "block";
}

loadScenarios(function() {
    displayFeedback();
});
