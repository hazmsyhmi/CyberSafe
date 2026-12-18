
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const statusFilter = document.getElementById("statusFilter");
const sortFilter = document.getElementById("sortFilter");

const scenarioContainer = document.getElementById("scenarioContainer");

function displayScenarios() {

    const search = searchInput.value.toLowerCase();
    const category = categoryFilter.value;
    const status = statusFilter.value;
    const sort = sortFilter.value;

    const filteredScenarios = [];

    getAppData();

    // Filter scenarios
    for (let i = 0; i < scenarios.length; i++) {

        const scenario = scenarios[i];

        const title = scenario.title.toLowerCase();
        const message = scenario.messageText.toLowerCase();

        const matchesSearch =
            title.indexOf(search) != -1 ||
            message.indexOf(search) != -1;

        const matchesCategory =
            category == "All" ||
            scenario.category == category;

        const matchesStatus =
            status == "All" ||
            getStatus(scenario.id) == status;

        if (matchesSearch && matchesCategory && matchesStatus) {
            filteredScenarios.push(scenario);
        }
    }

    // Sorting
    filteredScenarios.sort(function(a, b) {

        if (sort == "az") {
            return a.title.localeCompare(b.title);
        }
        else {
            return b.title.localeCompare(a.title);
        }

    });

    scenarioContainer.innerHTML = "";

    document.getElementById("resultCount").innerHTML =
        "Showing " + filteredScenarios.length +
        " of " + scenarios.length + " scenarios";

    if (filteredScenarios.length == 0) {

        document.getElementById("emptyMessage").style.display = "block";

    }
    else {

        document.getElementById("emptyMessage").style.display = "none";

    }

    // Display scenario cards
    for (let j = 0; j < filteredScenarios.length; j++) {

        const item = filteredScenarios[j];

        const currentStatus = getStatus(item.id);

        let badge = "";

        if (currentStatus == "Submitted") {
            badge = '<span class="badge bg-success">Submitted</span>';
        }
        else if (currentStatus == "Draft") {
            badge = '<span class="badge bg-warning text-dark">Draft</span>';
        }
        else {
            badge = '<span class="badge bg-secondary">Unanswered</span>';
        }

        let buttonText = "Start Scenario";

        if (currentStatus == "Draft") {
            buttonText = "Continue Scenario";
        }
        else if (currentStatus == "Submitted") {
            buttonText = "Review Scenario";
        }

        const card = `
            <div class="col-md-6 col-lg-4">

                <div class="card scenario-card">

                    <div class="card-body d-flex flex-column">

                        <div class="d-flex justify-content-between mb-3">

                            <span class="scenario-category">
                                ${item.category}
                            </span>

                            ${badge}

                        </div>

                        <h5>${item.title}</h5>

                        <p class="text-muted">${item.context}</p>

                        <p class="small">
                            <strong>Sender:</strong> ${item.senderLabel}
                        </p>

                        <a href="scenario-analysis.html?id=${item.id}"
                           class="btn btn-success mt-auto">

                            ${buttonText}

                        </a>

                    </div>

                </div>

            </div>
        `;

        scenarioContainer.innerHTML += card;
    }
}

// Search and filter events
searchInput.addEventListener("input", displayScenarios);

categoryFilter.addEventListener("change", displayScenarios);

statusFilter.addEventListener("change", displayScenarios);

sortFilter.addEventListener("change", displayScenarios);

// Clear filters
function clearFilters() {

    searchInput.value = "";
    categoryFilter.value = "All";
    statusFilter.value = "All";
    sortFilter.value = "az";

    displayScenarios();
}

document.getElementById("clearButton").onclick = clearFilters;

document.getElementById("emptyClearButton").onclick = clearFilters;

// Load JSON
loadScenarios(function() {
    displayScenarios();
});
