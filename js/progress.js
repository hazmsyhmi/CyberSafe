
function displayProgress() {

    getAppData();

    var summary = getSummary();

    // Overall information
    document.getElementById("completedCount").innerHTML =
        summary.completed + " / 12";

    document.getElementById("totalPoints").innerHTML =
        summary.points + " / 120";

    document.getElementById("percentage").innerHTML =
        summary.percentage.toFixed(1) + "%";

    var completion = (summary.completed / 12) * 100;

    document.getElementById("progressBar").style.width =
        completion + "%";

    document.getElementById("progressText").innerHTML =
        summary.completed + " of 12 scenarios completed.";

    // Category performance
    var categoryHTML = "";

    for (var category in summary.categories) {

        var data = summary.categories[category];

        var categoryPercentage = 0;

        if (data.completed > 0) {

            categoryPercentage =
                (data.points / (data.completed * 10)) * 100;
        }

        categoryHTML += `

            <tr>

                <td>${category}</td>

                <td>${data.completed} / 3</td>

                <td>${data.points} / ${data.completed * 10}</td>

                <td>${categoryPercentage.toFixed(1)}%</td>

            </tr>

        `;
    }

    document.getElementById("categoryTable").innerHTML =
        categoryHTML;

    // Scenario results
    var resultsHTML = "";

    var submittedCount = 0;

    for (var i = 0; i < scenarios.length; i++) {

        var scenario = scenarios[i];

        var status = getStatus(scenario.id);

        var points = "-";

        var action = "-";

        var badge = '<span class="badge bg-secondary">Unanswered</span>';

        if (status == "Draft") {

            badge = '<span class="badge bg-warning text-dark">Draft</span>';

            action = `
                <a href="scenario-analysis.html?id=${scenario.id}"
                   class="btn btn-sm btn-outline-primary">
                    Continue
                </a>
            `;
        }

        if (status == "Submitted") {

            submittedCount++;

            badge = '<span class="badge bg-success">Submitted</span>';

            points = appData.responses[scenario.id].score.total + " / 10";

            action = `
                <a href="feedback.html?id=${scenario.id}"
                   class="btn btn-sm btn-outline-primary">
                    Review
                </a>
            `;
        }

        resultsHTML += `

            <tr>

                <td>${scenario.title}</td>

                <td>${scenario.category}</td>

                <td>${badge}</td>

                <td>${points}</td>

                <td>${action}</td>

            </tr>

        `;
    }

    document.getElementById("resultsTable").innerHTML =
        resultsHTML;

    if (submittedCount == 0) {

        document.getElementById("emptyProgress").style.display =
            "block";
    }
    else {

        document.getElementById("emptyProgress").style.display =
            "none";
    }
}

// Print report
function printReport() {

    getAppData();

    var summary = getSummary();

    var reportHTML = `

        <h3>Overall Results</h3>

        <p>Completed: ${summary.completed} / 12</p>

        <p>Total Points: ${summary.points} / 120</p>

        <p>Percentage: ${summary.percentage.toFixed(1)}%</p>

        <h3>Category Performance</h3>

        <table class="table table-bordered">

            <tr>
                <th>Category</th>
                <th>Completed</th>
                <th>Points</th>
            </tr>

    `;

    for (var category in summary.categories) {

        var data = summary.categories[category];

        reportHTML += `

            <tr>
                <td>${category}</td>
                <td>${data.completed} / 3</td>
                <td>${data.points} / ${data.completed * 10}</td>
            </tr>

        `;
    }

    reportHTML += `
        </table>

        <h3>Submitted Scenario Details</h3>
    `;

    var found = false;

    for (var i = 0; i < scenarios.length; i++) {

        var scenario = scenarios[i];

        var response = appData.responses[scenario.id];

        if (response) {

            found = true;

            var selectedClues = "";

            for (var j = 0; j < scenario.cues.length; j++) {

                if (response.selectedCueIds.indexOf(scenario.cues[j].id) != -1) {

                    selectedClues += "<li>" + scenario.cues[j].text + "</li>";
                }
            }

            if (selectedClues == "") {
                selectedClues = "<li>None</li>";
            }

            var actionText = "";

            for (var k = 0; k < scenario.actions.length; k++) {

                if (scenario.actions[k].id == response.actionId) {
                    actionText = scenario.actions[k].text;
                }
            }

            reportHTML += `

                <div class="mb-4">

                    <h4>${scenario.title}</h4>

                    <p><strong>Category:</strong> ${scenario.category}</p>

                    <p><strong>Your Classification:</strong>
                    ${response.classification}</p>

                    <p><strong>Correct Classification:</strong>
                    ${scenario.correctClass}</p>

                    <p><strong>Your Selected Clues:</strong></p>

                    <ul>${selectedClues}</ul>

                    <p><strong>Your Response Action:</strong>
                    ${actionText}</p>

                    <p><strong>Classification Marks:</strong>
                    ${response.score.classificationScore}/4</p>

                    <p><strong>Clue Marks:</strong>
                    ${response.score.cueScore}/4</p>

                    <p><strong>Action Marks:</strong>
                    ${response.score.actionScore}/2</p>

                    <p><strong>Total Marks:</strong>
                    ${response.score.total}/10</p>

                    <p><strong>Explanation:</strong>
                    ${scenario.explanation}</p>

                    <hr>

                </div>

            `;
        }
    }

    if (found == false) {

        reportHTML += "<p>No submitted scenarios yet.</p>";
    }

    document.getElementById("printDate").innerHTML =
        "Generated: " + new Date().toLocaleString();

    document.getElementById("printContent").innerHTML =
        reportHTML;

    document.getElementById("screenProgress").style.display =
        "none";

    document.getElementById("printReport").style.display =
        "block";

    window.print();

    document.getElementById("screenProgress").style.display =
        "block";

    document.getElementById("printReport").style.display =
        "none";
}

// Reset demo
function resetProgress() {

    var answer = confirm(
        "Are you sure you want to reset all learning progress?"
    );

    if (answer == true) {

        getAppData();

        appData.drafts = {};
        appData.responses = {};

        if (saveAppData()) {
            alert("Learning progress has been reset.");
            displayProgress();
        }
    }
}

// Button events
document.getElementById("printButton").onclick = printReport;

document.getElementById("resetButton").onclick = resetProgress;

// Load data
loadScenarios(function() {
    displayProgress();
});
