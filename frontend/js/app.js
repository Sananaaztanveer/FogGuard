// ============================================
// FOGGUARD - SMART TRAIN CONNECTION ASSISTANT
// ============================================

const API_URL = `http://${window.location.hostname}:8000/api`;

// ============================================
// GET HTML ELEMENTS
// ============================================

const form = document.getElementById("risk-form");

const inputs = {
    scheduledArrival: document.getElementById("scheduled-arrival"),
    connectingDeparture: document.getElementById("connecting-departure"),
    reportedDelay: document.getElementById("reported-delay"),
    fogLevel: document.getElementById("fog-level"),
    minimumTransfer: document.getElementById("minimum-transfer")
};

const submitBtn = document.getElementById("submit-btn");
const resetBtn = document.getElementById("reset-btn");
const formError = document.getElementById("form-error");

const resultsEmpty = document.getElementById("results-empty");
const resultsLoading = document.getElementById("results-loading");
const resultsError = document.getElementById("results-error");
const resultsContent = document.getElementById("results-content");

const riskBanner = document.getElementById("risk-banner");
const riskIcon = document.getElementById("risk-icon");
const riskValue = document.getElementById("risk-value");
const riskMessage = document.getElementById("risk-message");

const bufferElement = document.getElementById("m-buffer");
const expectedElement = document.getElementById("m-expected");
const expectedSubElement = document.getElementById("m-expected-sub");
const fogElement = document.getElementById("m-fog");
const fogLevelElement = document.getElementById("m-fog-level");
const gapElement = document.getElementById("m-gap");
const effectiveElement = document.getElementById("m-effective");
const effectiveSubElement = document.getElementById("m-effective-sub");

const alternativeAdvice = document.getElementById("alternative-advice");
const alternativeMessage = document.getElementById("alternative-message");
const alternativeSuggestions = document.getElementById("alternative-suggestions");

const dataSource = document.getElementById("data-source");
const apiDisclaimer = document.getElementById("api-disclaimer");

const trainsLoading = document.getElementById("trains-loading");
const trainsError = document.getElementById("trains-error");
const trainsContainer = document.getElementById("trains-container");
// RISK HISTORY ELEMENTS
const historyLoading = document.getElementById("history-loading");
const historyError = document.getElementById("history-error");
const historyEmpty = document.getElementById("history-empty");
const historyContainer = document.getElementById("history-container");


// ============================================
// TIME CONVERSION
// ============================================

function timeToMinutes(timeString) {
    if (!timeString) return 0;

    const parts = timeString.split(":");

    const hours = Number(parts[0]);
    const minutes = Number(parts[1]);

    return (hours * 60) + minutes;
}

function minutesToTime(totalMinutes) {
    const roundedMinutes = Math.round(Number(totalMinutes));

    const hours = Math.floor(roundedMinutes / 60);
    const minutes = roundedMinutes % 60;

    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

function formatMinutes(value) {
    const number = Number(value);

    if (!Number.isFinite(number)) return "--";

    return `${Number(number.toFixed(2))} min`;
}


// ============================================
// SAFE TEXT DISPLAY
// ============================================

function safeText(value, fallback = "--") {
    if (value === null || value === undefined) {
        return fallback;
    }

    if (typeof value === "object") {
        return fallback;
    }

    return String(value);
}


// ============================================
// RESULT PANEL MANAGEMENT
// ============================================

function showPanel(panelToShow) {

    const panels = [
        resultsEmpty,
        resultsLoading,
        resultsError,
        resultsContent
    ];

    panels.forEach(panel => {
        if (panel) {
            panel.hidden = panel !== panelToShow;
        }
    });
}


// ============================================
// FORM VALIDATION
// ============================================

function validateForm() {

    if (formError) {
        formError.textContent = "";
        formError.hidden = true;
    }

    for (const input of Object.values(inputs)) {

        if (!input || input.value.trim() === "") {

            if (formError) {
                formError.textContent =
                    "Please complete all journey details.";

                formError.hidden = false;
            }

            return false;
        }
    }

    const delay = Number(inputs.reportedDelay.value);
    const transfer = Number(inputs.minimumTransfer.value);

    if (delay < 0 || transfer < 0) {

        if (formError) {
            formError.textContent =
                "Delay and minimum transfer cannot be negative.";

            formError.hidden = false;
        }

        return false;
    }

    if (!Number.isFinite(delay) || !Number.isFinite(transfer)) {

        if (formError) {
            formError.textContent = "Please enter valid numbers.";
            formError.hidden = false;
        }

        return false;
    }

    return true;
}


// ============================================
// RISK APPEARANCE
// ============================================

function updateRiskAppearance(riskLevel) {

    const risk = String(riskLevel || "").toUpperCase();

    if (riskBanner) {

        riskBanner.className = "";

        const riskClasses = {
            "LOW": "risk-low",
            "MEDIUM": "risk-medium",
            "HIGH": "risk-high",
            "LIKELY MISSED": "risk-missed"
        };

        riskBanner.classList.add(
            riskClasses[risk] || "risk-high"
        );
    }

    if (riskIcon) {

        const icons = {
            LOW: "✓",
            MEDIUM: "!",
            HIGH: "!",
            "LIKELY MISSED": "✕"
        };

        riskIcon.textContent = icons[risk] || "!";
    }
}


// ============================================
// DISPLAY RISK ASSESSMENT
// ============================================

function displayRiskResult(data) {

    const riskLevel =
        data.risk_level ||
        data.risk ||
        "UNKNOWN";

    const message =
    data.connection_advice ||
    data.message ||
    data.risk_message ||
    "Connection risk assessment completed.";

    if (riskValue) {
        riskValue.textContent = riskLevel;
    }

    if (riskMessage) {
        riskMessage.textContent = message;
    }

    updateRiskAppearance(riskLevel);

    // Remaining connection buffer

    if (bufferElement) {
        bufferElement.textContent =
            formatMinutes(data.remaining_buffer_minutes);
    }

    // Expected arrival

    if (expectedElement) {
        expectedElement.textContent =
            minutesToTime(data.expected_arrival_minutes);
    }

    if (expectedSubElement) {
        expectedSubElement.textContent =
            "Scheduled arrival plus reported delay";
    }

    // Fog padding

    if (fogElement) {
        fogElement.textContent =
            formatMinutes(data.fog_padding_minutes);
    }

    if (fogLevelElement) {
        fogLevelElement.textContent =
            `Fog level: ${String(inputs.fogLevel.value).toUpperCase()}`;
    }

    // Scheduled gap

    if (gapElement) {
        gapElement.textContent =
            formatMinutes(data.scheduled_gap_minutes);
    }

    // Effective arrival

    if (effectiveElement) {
        effectiveElement.textContent =
            minutesToTime(data.effective_arrival_minutes);
    }

    if (effectiveSubElement) {
        effectiveSubElement.textContent =
            "Expected arrival plus fog padding";
    }

    // Alternative advice

    if (alternativeAdvice) {
        alternativeAdvice.hidden = false;
    }

    if (alternativeMessage) {
        alternativeMessage.textContent =
            data.connection_advice ||
            data.alternative_advice ||
            "Consider checking alternative travel arrangements.";
    }

    if (alternativeSuggestions) {

    alternativeSuggestions.innerHTML = "";

    const suggestions =
        data.alternative_advice?.suggestions || [];

    suggestions.forEach(suggestion => {

        const li = document.createElement("li");

        li.textContent = suggestion;

        alternativeSuggestions.appendChild(li);

    });

    }

    // Data source

    if (dataSource) {
        dataSource.textContent =
            safeText(
                data.data_source,
                "USER_ENTERED_AND_ESTIMATED"
            );
    }

    // Disclaimer

    if (apiDisclaimer) {
        apiDisclaimer.textContent =
            "This is an estimate based on entered information, not official railway information.";
    }

    showPanel(resultsContent);
}


// ============================================
// ASSESS CONNECTION RISK
// ============================================

async function assessConnectionRisk(event) {

    event.preventDefault();

    if (!validateForm()) {
        return;
    }

    const payload = {

        scheduled_arrival:
            timeToMinutes(inputs.scheduledArrival.value),

        connecting_departure:
            timeToMinutes(inputs.connectingDeparture.value),

        reported_delay:
            Number(inputs.reportedDelay.value),

        fog_level:
            inputs.fogLevel.value,

        minimum_transfer:
            Number(inputs.minimumTransfer.value)
    };

    console.log("FogGuard request:", payload);

    showPanel(resultsLoading);

    if (submitBtn) {

        submitBtn.disabled = true;

        const label = submitBtn.querySelector(".btn-label");

        if (label) {
            label.textContent = "Assessing...";
        }
    }

    try {

        const response = await fetch(
            `${API_URL}/risk/assess`,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(payload)
            }
        );

        const data = await response.json();

        console.log("FogGuard response:", data);

        if (!response.ok) {

            throw new Error(
                data.detail ||
                data.message ||
                "Unable to assess connection risk."
            );
        }

        displayRiskResult(data);

    } catch (error) {

        console.error("FogGuard error:", error);

        if (resultsError) {

            const errorText = resultsError.querySelector("p");

            if (errorText) {
                errorText.textContent =
                    error.message || "Something went wrong.";
            }

        }

        showPanel(resultsError);

    } finally {

        if (submitBtn) {

            submitBtn.disabled = false;

            const label = submitBtn.querySelector(".btn-label");

            if (label) {
                label.textContent = "Assess Connection Risk";
            }
        }
    }
}


// ============================================
// RESET FORM
// ============================================

function resetForm() {

    if (form) {
        form.reset();
    }

    if (formError) {
        formError.textContent = "";
        formError.hidden = true;
    }

    if (alternativeAdvice) {
        alternativeAdvice.hidden = true;
    }

    showPanel(resultsEmpty);

    if (submitBtn) {

        submitBtn.disabled = false;

        const label = submitBtn.querySelector(".btn-label");

        if (label) {
            label.textContent = "Assess Connection Risk";
        }
    }
}


// ============================================
// LOAD SAMPLE TRAIN INFORMATION
// ============================================

async function loadTrains() {

    if (!trainsContainer) return;

    try {

        if (trainsLoading) {
            trainsLoading.hidden = false;
        }

        if (trainsError) {
            trainsError.hidden = true;
        }

        const response = await fetch(`${API_URL}/trains`);

        if (!response.ok) {
            throw new Error("Unable to load train information.");
        }

        const result = await response.json();

        const trains = Array.isArray(result)
            ? result
            : (result.trains || []);

        trainsContainer.innerHTML = "";

        if (trains.length === 0) {

            trainsContainer.textContent =
                "No sample train information available.";

            return;
        }

        trains.forEach(train => {

            const card = document.createElement("div");

            card.className = "train-card";

            const title = document.createElement("h3");

            title.textContent = safeText(
                train.name || train.train_name,
                "Sample Train"
            );

            const details = document.createElement("p");

            details.textContent =
                `Train ID: ${safeText(train.train_id || train.id)}`;

            const route = document.createElement("p");

            route.textContent =
                `Route: ${safeText(train.source || train.from)} → ${safeText(train.destination || train.to)}`;

            const departure = document.createElement("p");

            departure.textContent =
                `Departure: ${safeText(train.departure || train.departure_time)}`;

            const arrival = document.createElement("p");

            arrival.textContent =
                `Arrival: ${safeText(train.arrival || train.arrival_time)}`;

            const delay = document.createElement("p");

            delay.textContent =
                `Delay: ${safeText(train.delay_minutes || train.delay, "0")} minutes`;

            const fog = document.createElement("p");

            fog.textContent =
                `Fog: ${safeText(train.fog_level || train.fog)}`;

            card.append(
                title,
                details,
                route,
                departure,
                arrival,
                delay,
                fog
            );

            trainsContainer.appendChild(card);

        });

    } catch (error) {

        console.error("Train loading error:", error);

        if (trainsError) {
            trainsError.hidden = false;
        }

    } finally {

        if (trainsLoading) {
            trainsLoading.hidden = true;
        }
    }
}

// ============================================
// LOAD RISK HISTORY
// ============================================

async function loadRiskHistory() {

    if (!historyContainer) return;

    try {

        historyLoading.hidden = false;
        historyError.hidden = true;
        historyEmpty.hidden = true;

        const response = await fetch(`${API_URL}/risk/history`);

        if (!response.ok) {
            throw new Error("Unable to load risk history.");
        }

        const data = await response.json();

        historyContainer.innerHTML = "";

        const assessments = data.assessments || [];

        if (assessments.length === 0) {
            historyEmpty.hidden = false;
            return;
        }

        assessments.forEach(item => {

            const card = document.createElement("div");
            card.className = "train-card";

            const title = document.createElement("h3");
            title.textContent = item.result.risk_level;

            const details = document.createElement("p");
            details.textContent =
                `Scheduled arrival: ${minutesToTime(item.scheduled_arrival)}`;

            const departure = document.createElement("p");
            departure.textContent =
                `Connecting departure: ${minutesToTime(item.connecting_departure)}`;

            const delay = document.createElement("p");
            delay.textContent =
                `Reported delay: ${item.reported_delay} minutes`;

            const fog = document.createElement("p");
            fog.textContent =
                `Fog level: ${item.fog_level}`;

            card.append(title, details, departure, delay, fog);

            historyContainer.appendChild(card);

        });

    } catch (error) {

        console.error("Risk history error:", error);
        historyError.hidden = false;

    } finally {

        historyLoading.hidden = true;

    }
}
// ============================================
// EVENT LISTENERS
// ============================================

if (form) {
    form.addEventListener("submit", assessConnectionRisk);
}

if (resetBtn) {
    resetBtn.addEventListener("click", resetForm);
}


// ============================================
// INITIALIZE FOGGUARD
// ============================================

function initializeFogGuard() {

    showPanel(resultsEmpty);

    if (alternativeAdvice) {
        alternativeAdvice.hidden = true;
    }

    loadTrains();
     loadRiskHistory();
}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeFogGuard
    );

} else {

    initializeFogGuard();
}