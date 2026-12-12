
var scenarioID = window.location.search.split("=")[1];

var currentScenario;

var scenarioContent = document.getElementById("scenarioContent");

// Load selected scenario
function showScenario() {

    currentScenario = getScenario(scenarioID);

    if (currentScenario == null) {

        scenarioContent.innerHTML = `
            <div class="alert alert-danger">
                Scenario not found.
                <a href="scenario-library.html">Return to library</a>
            </div>
        `;

        return;
    }

    getAppData();

    // Prevent another submission
    if (appData.responses[scenarioID]) {

        window.location.href =
            "feedback.html?id=" + scenarioID;

        return;
    }

    var draft = appData.drafts[scenarioID];

    var classification = "";
    var actionID = "";
    var selectedCues = [];

    if (draft) {
        classification = draft.classification;
        actionID = draft.actionID;
        selectedCues = draft.selectedCues;
    }

    var html = `
        <div class="alert alert-info">
            <strong>Fictional Training Scenario</strong>
            <p class="mb-0">This message is created for educational purposes.</p>
        </div>

        <div class="card p-4 mb-4">

            <span class="badge bg-primary mb-3">
                ${currentScenario.category}
            </span>

            <h3>${currentScenario.title}</h3>

            <p class="text-muted">${currentScenario.context}</p>

            <hr>

            <p><strong>Sender:</strong> ${currentScenario.sender}</p>

            <p><strong>Subject:</strong> ${currentScenario.subject}</p>

            <div class="message-box">
                ${currentScenario.message}
            </div>

        </div>

        <form id="answerForm">

            <div class="card question-card">

                <h5>Question 1: Classify this message</h5>

                <p class="text-muted">Select one answer.</p>

                <div class="form-check choice-option">
                    <input class="form-check-input"
                        type="radio"
                        name="classification"
                        id="suspicious"
                        value="Suspicious"
                        ${classification == "Suspicious" ? "checked" : ""}>

                    <label class="form-check-label" for="suspicious">
                        Suspicious
                    </label>
                </div>

                <div class="form-check choice-option">
                    <input class="form-check-input"
                        type="radio"
                        name="classification"
                        id="routine"
                        value="Routine"
                        ${classification == "Routine" ? "checked" : ""}>

                    <label class="form-check-label" for="routine">
                        Routine
                    </label>
                </div>

                <p id="classificationError" class="text-danger"></p>

            </div>

            <div class="card question-card">

                <h5>Question 2: Identify the clues</h5>

                <p class="text-muted">
                    Select up to four clues. You may select zero clues.
                </p>

                <div id="cueOptions"></div>

                <p id="cueError" class="text-danger"></p>

            </div>

            <div class="card question-card">

                <h5>Question 3: What should you do?</h5>

                <p class="text-muted">Select one response action.</p>

                <div id="actionOptions"></div>

                <p id="actionError" class="text-danger"></p>

            </div>

            <div class="alert alert-secondary">
                Classification: 4 marks |
                Clues: 4 marks |
                Action: 2 marks |
                Total: 10 marks
            </div>

            <div class="d-flex justify-content-between mb-5">

                <a href="scenario-library.html" class="btn btn-outline-secondary">
                    Cancel
                </a>

                <button type="submit" class="btn btn-primary btn-lg">
                    Submit Answer
                </button>

            </div>

        </form>
    `;

    scenarioContent.innerHTML = html;

    // Display four cue options
    var cueHTML = "";

    for (var i = 0; i < currentScenario.cues.length; i++) {

        var cue = currentScenario.cues[i];

        var checked = "";

        if (selectedCues.indexOf(cue.id) != -1) {
            checked = "checked";
        }

        cueHTML += `
            <div class="form-check choice-option">

                <input class="form-check-input"
                    type="checkbox"
                    name="cues"
                    id="cue${cue.id}"
                    value="${cue.id}"
                    ${checked}>

                <label class="form-check-label" for="cue${cue.id}">
                    ${cue.text}
                </label>

            </div>
        `;
    }

    document.getElementById("cueOptions").innerHTML = cueHTML;

    // Display three action options
    var actionHTML = "";

    for (var j = 0; j < currentScenario.actions.length; j++) {

        var action = currentScenario.actions[j];

        var actionChecked = "";

        if (actionID == action.id) {
            actionChecked = "checked";
        }

        actionHTML += `
            <div class="form-check choice-option">

                <input class="form-check-input"
                    type="radio"
                    name="action"
                    id="action${action.id}"
                    value="${action.id}"
                    ${actionChecked}>

                <label class="form-check-label" for="action${action.id}">
                    ${action.text}
                </label>

            </div>
        `;
    }

    document.getElementById("actionOptions").innerHTML = actionHTML;

    // Save draft when an answer changes
    var form = document.getElementById("answerForm");

    form.addEventListener("change", function(event) {

        var checkedCues = document.querySelectorAll(
            'input[name="cues"]:checked'
        );

        if (checkedCues.length > 4) {

            alert("You can only select four clues.");

            event.target.checked = false;
        }

        saveDraft();
    });

    form.addEventListener("submit", submitAnswer);
}

// Save draft answers
function saveDraft() {

    getAppData();

    var classification = "";
    var actionID = "";
    var selectedCues = [];

    var classInput = document.querySelector(
        'input[name="classification"]:checked'
    );

    var actionInput = document.querySelector(
        'input[name="action"]:checked'
    );

    if (classInput) {
        classification = classInput.value;
    }

    if (actionInput) {
        actionID = actionInput.value;
    }

    var checkedCues = document.querySelectorAll(
        'input[name="cues"]:checked'
    );

    for (var i = 0; i < checkedCues.length; i++) {
        selectedCues.push(checkedCues[i].value);
    }

    appData.drafts[scenarioID] = {
        classification: classification,
        selectedCues: selectedCues,
        actionID: actionID
    };

    saveAppData();
}

// Submit answers
function submitAnswer(event) {

    event.preventDefault();

    getAppData();

    if (appData.responses[scenarioID]) {

        window.location.href =
            "feedback.html?id=" + scenarioID;

        return;
    }

    var classification = "";

    var actionID = "";

    var selectedCues = [];

    var classInput = document.querySelector(
        'input[name="classification"]:checked'
    );

    var actionInput = document.querySelector(
        'input[name="action"]:checked'
    );

    if (classInput) {
        classification = classInput.value;
    }

    if (actionInput) {
        actionID = actionInput.value;
    }

    var checkedCues = document.querySelectorAll(
        'input[name="cues"]:checked'
    );

    for (var i = 0; i < checkedCues.length; i++) {
        selectedCues.push(checkedCues[i].value);
    }

    var valid = true;

    document.getElementById("classificationError").innerHTML = "";
    document.getElementById("actionError").innerHTML = "";
    document.getElementById("cueError").innerHTML = "";

    if (classification == "") {

        document.getElementById("classificationError").innerHTML =
            "Please select Suspicious or Routine.";

        valid = false;
    }

    if (actionID == "") {

        document.getElementById("actionError").innerHTML =
            "Please select one response action.";

        valid = false;
    }

    if (selectedCues.length > 4) {

        document.getElementById("cueError").innerHTML =
            "Maximum four clues allowed.";

        valid = false;
    }

    if (valid == false) {
        saveDraft();
        return;
    }

    // Calculate marks
    var score = calculateScore(
        currentScenario,
        classification,
        selectedCues,
        actionID
    );

    // Save submitted response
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

        window.location.href =
            "feedback.html?id=" + scenarioID;
    }
}

// Start
loadScenarios(function() {
    showScenario();
});
