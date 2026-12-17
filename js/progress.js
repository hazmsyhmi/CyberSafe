function percentage(points, count) {
    if (count == 0) return "Not started";
    return (points / (count * 10) * 100).toFixed(1) + "%";
}

function choiceText(choices, ids) {
    let text = [];

    for (let choice of choices) {
        if (ids.includes(choice.id)) {
            text.push(choice.text);
        }
    }
    return text.join("; ") || "None";
}

function displayProgress() {
    let completed = 0, points = 0;
    let rows = "", details = "", categoryRows = "";

    let categories = {
        "Account Alerts": { count: 0, points: 0 },
        "Parcel Messages": { count:     0, points: 0 },
        "Job Offers": { count: 0, points: 0 },
        "Campus Notices": { count: 0, points: 0 }
    };

    try {
        let saved = localStorage.getItem(storageKey);
        if (saved != null) appData = JSON.parse(saved);

        if (!appData.responses || !appData.drafts) {
            throw new Error("Invalid data");
        }

        for (let s of scenarios) {
            let r = appData.responses[s.id];
            let status = getStatus(s.id);
            let marks = "-", link = "-";

            if (r && r.status == "Submitted") {
                let score = calculateScore(s, r.classification,
                    r.selectedCueIds, r.actionId);

                completed++;
                points += score.total;
                categories[s.category].count++;
                categories[s.category].points += score.total;

                marks = score.total + "/10";
                link = `<a href="feedback.html?id=${s.id}">Review</a>`;

                details += `
                    <h4>${s.title} (${marks})</h4>
                    <p>Classification: ${r.classification}</p>
                    <p>Selected cues: ${choiceText(s.cues, r.selectedCueIds)}</p>
                    <p>Selected action: ${choiceText(s.actions, [r.actionId])}</p>
                    <p>Correct classification: ${s.correctClass}</p>
                    <p>Correct cues: ${choiceText(s.cues, s.correctCues)}</p>
                    <p>Correct action: ${choiceText(s.actions, [s.correctActionId])}</p>
                    <p>Explanation: ${s.explanation}</p><hr>`;
            }

            rows += `<tr>
                ${scenarios.indexOf(s) % 3 == 0 ?
                    `<td rowspan="3" class="align-middle">${s.category}</td>` : ""}
                <td>${s.title}</td>
                <td class="text-center">${status}</td>
                <td class="text-center">${marks}</td>
                <td class="text-center">${link}</td>
            </tr>`;
        }
    } catch (error) {
        alert("Unable to read progress. Reload or use Reset Demo.");
        return;
    }

    for (let name in categories) {
        let c = categories[name];

        categoryRows += `<tr>
            <td>${name}</td>
            <td>${c.count}/3</td>
            <td>${c.points}/${c.count * 10}</td>
            <td>${percentage(c.points, c.count)}</td>
        </tr>`;
    }

    let message = "Complete attempt.";

    if (completed == 0)
        message = "Not started. Complete a scenario to begin.";
    else if (completed < 12)
        message = "Incomplete attempt. Continue learning.";

    $("#completedCount").text(completed + "/12");
    $("#totalPoints").text(points + "/" + completed * 10);
    $("#percentage").text(percentage(points, completed));
    $("#progressBar").css("width", completed / 12 * 100 + "%");
    $("#progressText").text(completed + " of 12 scenarios completed.");
    $("#categoryTable").html(categoryRows);
    $("#resultsTable").html(rows);
    $("#emptyProgress").text(message).show();

    $("#printContent").html(`
        <p>Completed: ${completed}/12</p>
        <p>Points: ${points}/${completed * 10}</p>
        <p>Percentage: ${percentage(points, completed)}</p>
        <p>${message}</p>
        <h3>Category Performance</h3>
        <table class="table table-bordered">
            <tr><th>Category</th><th>Completed</th>
            <th>Points</th><th>Percentage</th></tr>
            ${categoryRows}
        </table>
        <h3>Submitted Answers</h3>
        ${details || "<p>No submitted answers yet.</p>"}
    `);
}

function resetProgress() {
    if (confirm("Reset all drafts and submitted answers?")) {
        localStorage.removeItem(storageKey);
        location.reload();
    }
}

function printReport() {
    $("#printDate").text("Generated: " + new Date().toLocaleString());
    window.print();
}

$("#resetButton").click(resetProgress);
$("#printButton").click(printReport);

loadScenarios(displayProgress);