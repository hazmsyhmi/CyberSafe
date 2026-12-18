
function percentage(points, count) {
    if (count == 0) return "Not started";
    return (points / (count * 10) * 100).toFixed(1) + "%";
}

function choiceText(choices, ids) {
    let text = "";

    for (let i = 0; i < choices.length; i++) {
        for (let j = 0; j < ids.length; j++) {
            if (choices[i].id == ids[j]) {
                if (text != "") text = text + "; ";
                text = text + choices[i].text;
            }
        }
    }

    if (text == "") return "None";
    return text;
}

function choiceList(choices, ids) {
    let text = "";

    for (let i = 0; i < choices.length; i++) {
        for (let j = 0; j < ids.length; j++) {
            if (choices[i].id == ids[j]) {
                text = text + "<li>" + choices[i].text + "</li>";
            }
        }
    }

    if (text == "") {
        text = "<li>None selected</li>";
    }

    return "<ul style='margin:0; padding-left:18px;'>" + text + "</ul>";
}

function displayProgress() {
    let completed = 0, points = 0;
    let rows = "", details = "", categoryRows = "";

    let categories = {
        "Account Alerts": {count: 0, points: 0},
        "Parcel Messages": {count: 0, points: 0},
        "Job Offers": {count: 0, points: 0},
        "Campus Notices": {count: 0, points: 0}
    };

    try {
        let saved = localStorage.getItem(storageKey);
        if (saved != null) appData = JSON.parse(saved);

        if (!appData.responses || !appData.drafts) {
            throw new Error("Invalid data");
        }

        for (let i = 0; i < scenarios.length; i++) {
            let s = scenarios[i];
            let r = appData.responses[s.id];
            let badge = "bg-secondary";
            let status = getStatus(s.id);

            if (status == "Submitted") {
                badge = "bg-success";
            } else if (status == "Draft") {
                badge = "bg-warning text-dark";
            }

            let marks = "-", link = "-";

            if (r && r.status == "Submitted") {
                let score = calculateScore(s, r.classification,
                    r.selectedCueIds, r.actionId);

                completed = completed + 1;
                points = points + score.total;

                let c = categories[s.category];
                c.count = c.count + 1;
                c.points = c.points + score.total;

                marks = score.total + "/10";

                link = "<a class='btn btn-sm btn-outline-secondary action-btn' href='feedback.html?id="
                    + s.id + "'>Review</a>";

                details = details + "<div class='report-answer'>"
                    + "<h4>" + s.title + " (" + marks + ")</h4>"
                    + "<table class='table table-bordered'>"
                    + "<tr><th>Question</th><th>Your Answer</th><th>Correct Answer</th><th>Marks</th></tr>"
                    + "<tr><td>Classification</td><td>" + r.classification + "</td><td>"
                    + s.correctClass + "</td><td>" + score.classificationScore + "/4</td></tr>"
                    + "<tr><td>Clues</td><td>" + choiceList(s.cues, r.selectedCueIds)
                    + "</td><td>" + choiceList(s.cues, s.correctCues)
                    + "</td><td>" + score.cueScore + "/4</td></tr>"
                    + "<tr><td>Action</td><td>" + choiceList(s.actions, [r.actionId])
                    + "</td><td>" + choiceList(s.actions, [s.correctActionId])
                    + "</td><td>" + score.actionScore + "/2</td></tr>"
                    + "</table><p><strong>Explanation:</strong> "
                    + s.explanation + "</p></div>";

            } else if (status == "Draft") {
                link = "<a class='btn btn-sm btn-warning action-btn' href='scenario-analysis.html?id="
                    + s.id + "'>Continue</a>";
            }

            rows = rows + "<tr>";

            if (i % 3 == 0) {
                rows = rows + "<td rowspan='3' class='align-middle'>"
                    + s.category + "</td>";
            }

            rows = rows + "<td>" + s.title + "</td>"
                + "<td class='text-center'><span class='badge " + badge + "'>"
                + status + "</span></td>"
                + "<td class='text-center'>" + marks + "</td>"
                + "<td class='text-center'>" + link + "</td></tr>";
        }

    } catch (error) {
        alert("Unable to read progress. Reload or use Reset Demo.");
        return;
    }

    for (let name in categories) {
        let c = categories[name];

        categoryRows = categoryRows + "<tr><td>" + name + "</td>"
            + "<td>" + c.count + "/3</td>"
            + "<td>" + c.points + "/" + (c.count * 10) + "</td>"
            + "<td>" + percentage(c.points, c.count) + "</td></tr>";
    }

    let message = "Complete attempt.";

    if (completed == 0) {
        message = "Not started. Complete a scenario to begin.";
        details = "<p>No submitted answers yet.</p>";
    } else if (completed < 12) {
        message = "Incomplete attempt. Continue learning.";
    }

    document.getElementById("completedCount").innerHTML = completed + "/12";
    document.getElementById("totalPoints").innerHTML = points + "/" + (completed * 10);
    document.getElementById("percentage").innerHTML = percentage(points, completed);
    document.getElementById("progressBar").style.width = (completed / 12 * 100) + "%";
    document.getElementById("progressText").innerHTML = completed + " of 12 scenarios completed.";
    document.getElementById("categoryTable").innerHTML = categoryRows;
    document.getElementById("resultsTable").innerHTML = rows;
    document.getElementById("emptyProgress").innerHTML = message;
    document.getElementById("emptyProgress").style.display = "block";

    document.getElementById("printContent").innerHTML =
        "<p>Completed: " + completed + "/12</p>"
        + "<p>Points: " + points + "/" + (completed * 10) + "</p>"
        + "<p>Percentage: " + percentage(points, completed) + "</p>"
        + "<p>" + message + "</p>"
        + "<h3>Category Performance</h3>"
        + "<table class='table table-bordered'>"
        + "<tr><th>Category</th><th>Completed</th><th>Points</th><th>Percentage</th></tr>"
        + categoryRows + "</table>"
        + "<h3>Submitted Answers</h3>" + details;
}

function resetProgress() {
    if (confirm("Reset all drafts and submitted answers?")) {
        localStorage.removeItem(storageKey);
        location.reload();
    }
}

function printReport() {
    document.getElementById("printDate").innerHTML =
        "Generated: " + new Date().toLocaleString();

    window.print();
}

document.getElementById("resetButton").onclick = resetProgress;
document.getElementById("printButton").onclick = printReport;

loadScenarios(displayProgress);
