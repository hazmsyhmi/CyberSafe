var scenarioID = window.location.search.split("=")[1];
var currentScenario;
var scenarioContent = document.getElementById("scenarioContent");

// Get the selected radio button value
function getRadioValue(name) {

    var inputs = document.getElementsByName(name);

    for (var i = 0; i < inputs.length; i++) {
        if (inputs[i].checked) {
            return inputs[i].value;
        }
    }

    return "";
}

// Get all selected clues
function getSelectedCues() {

    var inputs = document.getElementsByName("cues");
    var selected = [];

    for (var i = 0; i < inputs.length; i++) {
        if (inputs[i].checked) {
            selected.push(inputs[i].value);
        }
    }

    return selected;
}

// Show the selected scenario
function showScenario() {

    currentScenario = getScenario(scenarioID);

    if (currentScenario == null) {
        document.getElementById("notFound").style.display = "block";
        return;
    }

    getAppData();

    // Already submitted, go to feedback
    if (appData.responses[scenarioID]) {
        window.location.href = "feedback.html?id=" + scenarioID;
        return;
    }

    // textContent shows the message as plain text
    document.getElementById("category").textContent = currentScenario.category;
    document.getElementById("title").textContent = currentScenario.title;
    document.getElementById("context").textContent = currentScenario.context;
    document.getElementById("sender").textContent = currentScenario.senderLabel;
    document.getElementById("subject").textContent = currentScenario.subject;
    document.getElementById("message").textContent = currentScenario.messageTest;

    // Saved draft
    var classification = "";
    var actionID = "";
    var selectedCues = [];

    if (appData.drafts[scenarioID]) {
        classification = appData.drafts[scenarioID].classification;
        actionID = appData.drafts[scenarioID].actionID;
        selectedCues = appData.drafts[scenarioID].selectedCues;
    }

    if (classification == "Suspicious") {
        document.getElementById("suspicious").checked = true;
    }

    if (classification == "Routine") {
        document.getElementById("routine").checked = true;
    }

    // Clue options
    var cueHTML = "";

    for (var i = 0; i < currentScenario.cues.length; i++) {

        var cue = currentScenario.cues[i];
        var checked = "";

        if (selectedCues.indexOf(cue.id) != -1) {
            checked = "checked";
        }

        cueHTML += '<div class="form-check choice-option ps-5">';
        cueHTML += '<input class="form-check-input" type="checkbox" name="cues" id="cue' + cue.id + '" value="' + cue.id + '" ' + checked + '>';
        cueHTML += '<label class="form-check-label" for="cue' + cue.id + '">' + cue.text + '</label>';
        cueHTML += '</div>';
    }

    document.getElementById("cueOptions").innerHTML = cueHTML;

    // Action options
    var actionHTML = "";

    for (var j = 0; j < currentScenario.actions.length; j++) {

        var action = currentScenario.actions[j];
        var actionChecked = "";

        if (actionID == action.id) {
            actionChecked = "checked";
        }

        actionHTML += '<div class="form-check choice-option ps-5">';
        actionHTML += '<input class="form-check-input" type="radio" name="action" id="action' + action.id + '" value="' + action.id + '" ' + actionChecked + '>';
        actionHTML += '<label class="form-check-label" for="action' + action.id + '">' + action.text + '</label>';
        actionHTML += '</div>';
    }

    document.getElementById("actionOptions").innerHTML = actionHTML;

    scenarioContent.style.display = "block";

    document.getElementById("answerForm").onchange = saveDraft;
    document.getElementById("answerForm").onsubmit = submitAnswer;
}

// Save draft answers
function saveDraft() {

    getAppData();

    appData.drafts[scenarioID] = {
        classification: getRadioValue("classification"),
        selectedCues: getSelectedCues(),
        actionID: getRadioValue("action")
    };

    saveAppData();
}

// Submit answers
function submitAnswer() {

    getAppData();

    if (appData.responses[scenarioID]) {
        window.location.href = "feedback.html?id=" + scenarioID;
        return false;
    }

    var classification = getRadioValue("classification");
    var actionID = getRadioValue("action");
    var selectedCues = getSelectedCues();
    var valid = true;

    document.getElementById("classificationError").innerHTML = "";
    document.getElementById("actionError").innerHTML = "";

    if (classification == "") {
        document.getElementById("classificationError").innerHTML = "Please select Suspicious or Routine.";
        valid = false;
    }

    if (actionID == "") {
        document.getElementById("actionError").innerHTML = "Please select one response action.";
        valid = false;
    }

    if (valid == false) {
        return false;
    }

    var score = calculateScore(currentScenario, classification, selectedCues, actionID);

    appData.responses[scenarioID] = {
        scenarioId: scenarioID,
        classification: classification,
        selectedCueIds: selectedCues,
        actionId: actionID,
        status: "Submitted",
        submittedAt: new Date().toISOString(),
        score: score
    };

    delete appData.drafts[scenarioID];

    if (saveAppData()) {
        window.location.href = "feedback.html?id=" + scenarioID;
    }

    return false;
}

// Start
loadScenarios(function() {
    showScenario();
});
