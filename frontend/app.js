/*==================================================
 HirePilot AI
 app.js
==================================================*/

const BACKEND_URL = "http://127.0.0.1:8000";
const STORAGE_KEY = "hirepilotAnalyzedCandidates";

let currentPage = "dashboard";
let currentCandidate = null;
let interviewData = null;
let candidates = [];

const DEFAULT_JOB_DESCRIPTION = `Software Engineer

Requirements

- Bachelor's Degree in Computer Science or Software Engineering
- React.js
- Next.js
- JavaScript / TypeScript
- Node.js
- Express.js
- REST API
- PostgreSQL
- Git

Responsibilities

- Build scalable web applications
- Build REST APIs
- Collaborate with UI/UX Designers
- Participate in code reviews

Preferred Skills

- Docker
- AWS
- CI/CD
- Agile Development`;

const demoCandidates = [
    {
        id: "demo-ava-mitchell",
        name: "Ava Mitchell",
        role: "Senior Software Engineer",
        email: "ava@email.com",
        experience: "6 Years",
        location: "New York",
        match: 94,
        recommendation: "Strong Hire",
        summary: "Ava is a strong senior engineer with practical React, Next.js and Node.js experience, plus leadership exposure on production teams.",
        strengths: ["React", "Next.js", "Node.js", "Leadership"],
        missing: ["Docker", "Kubernetes"]
    },
    {
        id: "demo-sarah-johnson",
        name: "Sarah Johnson",
        role: "Frontend Engineer",
        email: "sarah@email.com",
        experience: "4 Years",
        location: "Austin",
        match: 91,
        recommendation: "Hire",
        summary: "Sarah shows strong frontend delivery skills with React, TypeScript and design-system experience aligned to the role.",
        strengths: ["React", "TypeScript", "UI Systems", "Testing"],
        missing: ["Backend APIs", "AWS"]
    },
    {
        id: "demo-michael-chen",
        name: "Michael Chen",
        role: "Backend Engineer",
        email: "michael@email.com",
        experience: "5 Years",
        location: "Singapore",
        match: 89,
        recommendation: "Hire",
        summary: "Michael has solid backend engineering experience across APIs, databases and cloud deployment workflows.",
        strengths: ["Node.js", "PostgreSQL", "REST API", "Docker"],
        missing: ["React", "Next.js"]
    }
];

function getInitials(name) {
    return String(name || "?")
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(part => part[0])
        .join("")
        .toUpperCase() || "?";
}

function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function normalize(value) {
    return String(value || "").toLowerCase().trim();
}

function recommendationClass(recommendation) {
    const value = normalize(recommendation);
    if (value.includes("reject")) return "danger";
    if (value.includes("consider") || value.includes("review")) return "warning";
    return "success";
}

function createCandidateId(candidate) {
    const key = [candidate.name, candidate.role, candidate.email].filter(Boolean).join("-");
    return normalize(key).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || `candidate-${Date.now()}`;
}

function loadStoredCandidates() {
    try {
        const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        return Array.isArray(stored) ? stored : [];
    } catch (error) {
        return [];
    }
}

function saveStoredCandidates() {
    const analyzed = candidates.filter(candidate => !candidate.demo);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(analyzed));
}

function buildSearchText(candidate) {
    return [
        candidate.name,
        candidate.role,
        candidate.experience,
        candidate.location,
        ...(candidate.strengths || []),
        ...(candidate.missing || [])
    ].filter(Boolean).join(" ").toLowerCase();
}

function mergeCandidates(baseCandidates, savedCandidates) {
    const map = new Map();
    [...baseCandidates, ...savedCandidates].forEach(candidate => {
        const id = candidate.id || createCandidateId(candidate);
        if (!map.has(id)) {
            map.set(id, { ...candidate, id });
        }
    });
    return [...map.values()];
}

function renderCandidateCards(keyword = "") {
    const container = document.getElementById("candidateCards");
    if (!container) return;

    const query = normalize(keyword);
    const visibleCandidates = candidates.filter(candidate => !query || buildSearchText(candidate).includes(query));

    if (!visibleCandidates.length) {
        container.innerHTML = `<p class="empty-state">No candidates match your search.</p>`;
        return;
    }

    container.innerHTML = visibleCandidates.map(candidate => {
        const deleteButton = candidate.demo ? "" : `
            <button class="candidate-delete" type="button" aria-label="Delete ${escapeHtml(candidate.name)}" title="Delete candidate" onclick="deleteCandidate(event, '${escapeHtml(candidate.id)}')">
                <i data-lucide="trash-2"></i>
            </button>
        `;

        return `
            <article class="candidate-card${currentCandidate && currentCandidate.id === candidate.id ? " active" : ""}" data-candidate-id="${escapeHtml(candidate.id)}" onclick="openCandidate('${escapeHtml(candidate.id)}')" tabindex="0" role="button" onkeydown="handleCandidateCardKey(event, '${escapeHtml(candidate.id)}')">
                ${deleteButton}
                <div class="candidate-card-header">
                    <div class="avatar">${escapeHtml(getInitials(candidate.name))}</div>
                    <div>
                        <strong>${escapeHtml(candidate.name)}</strong>
                        <span>${escapeHtml(candidate.role)}</span>
                    </div>
                </div>
                <div class="candidate-card-metrics">
                    <div class="candidate-metric">
                        <span>Resume Match</span>
                        <strong>${Number(candidate.match) || 0}%</strong>
                    </div>
                    <div class="candidate-metric">
                        <span>Experience</span>
                        <strong>${escapeHtml(candidate.experience)}</strong>
                    </div>
                </div>
                <div class="candidate-card-footer">
                    <span class="badge ${recommendationClass(candidate.recommendation)}">${escapeHtml(candidate.recommendation)}</span>
                    <small>${escapeHtml(candidate.location || "Location not provided")}</small>
                </div>
            </article>
        `;
    }).join("");

    refreshIcons();
}

function showPage(page) {
    currentPage = page;

    document.querySelectorAll(".page").forEach(section => {
        section.classList.toggle("active", section.id === page);
    });

    document.querySelectorAll(".menu[data-page]").forEach(button => {
        button.classList.toggle("active", button.dataset.page === page);
    });

    const searchBox = document.querySelector(".search-box");
    const searchInput = document.getElementById("searchInput");
    const dashboard = page === "dashboard";

    if (searchBox) searchBox.style.display = dashboard ? "flex" : "none";
    if (searchInput) {
        searchInput.disabled = !dashboard;
        if (!dashboard) {
            searchInput.value = "";
            renderCandidateCards("");
        }
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function loadDefaultJobDescription() {
    const jd = document.getElementById("jd-input");
    if (jd && jd.value.trim() === "") jd.value = DEFAULT_JOB_DESCRIPTION;
}

function refreshIcons() {
    if (window.lucide) lucide.createIcons();
}

function notify(message) {
    alert(message);
}

function showLoading(text = "Loading...") {
    hideLoading();
    const overlay = document.createElement("div");
    overlay.id = "loadingOverlay";
    overlay.innerHTML = `
        <div class="loading-box">
            <div class="spinner"></div>
            <h3>HirePilot AI</h3>
            <p>${escapeHtml(text)}</p>
        </div>
    `;
    document.body.appendChild(overlay);
}

function hideLoading() {
    const loading = document.getElementById("loadingOverlay");
    if (loading) loading.remove();
}

function openCandidate(id) {
    const candidate = candidates.find(item => String(item.id) === String(id));
    if (!candidate) {
        notify("Candidate not found.");
        return;
    }

    currentCandidate = candidate;
    interviewData = null;
    updateAnalysis();
    updateInterview();
    updateReport();
    renderCandidateCards(document.getElementById("searchInput")?.value || "");
    showPage("analysis");
}

function handleCandidateCardKey(event, id) {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openCandidate(id);
    }
}

function refreshSelectedCandidateViews() {
    if (!currentCandidate && candidates.length) {
        currentCandidate = candidates[0];
    }

    updateAnalysis();
    updateInterview();
    updateReport();
    renderCandidateCards(document.getElementById("searchInput")?.value || "");
}

function deleteCandidate(event, id) {
    event.stopPropagation();
    event.preventDefault();

    const candidate = candidates.find(item => String(item.id) === String(id));
    if (!candidate || candidate.demo) return;

    const confirmed = confirm(`Delete ${candidate.name} from the dashboard?`);
    if (!confirmed) return;

    const deletedSelected = currentCandidate && String(currentCandidate.id) === String(id);
    candidates = candidates.filter(item => String(item.id) !== String(id));
    saveStoredCandidates();

    if (deletedSelected) {
        currentCandidate = candidates[0] || null;
        interviewData = null;
    }

    refreshSelectedCandidateViews();
}

function updateAnalysis() {
    if (!currentCandidate) return;

    document.getElementById("candidate-name").innerText = currentCandidate.name;
    document.getElementById("candidate-role").innerText = currentCandidate.role;
    document.getElementById("match-score").innerText = `${Number(currentCandidate.match) || 0}%`;
    document.getElementById("ai-summary").innerText = currentCandidate.summary;

    const avatar = document.getElementById("candidateAvatar");
    if (avatar) avatar.innerText = getInitials(currentCandidate.name);

    updateList("strengthList", currentCandidate.strengths);
    updateList("missingSkills", currentCandidate.missing);
    updateRecommendation();
}

function updateList(id, items) {
    const list = document.getElementById(id);
    if (!list) return;
    list.innerHTML = (items || []).map(item => `<li>${escapeHtml(item)}</li>`).join("");
}

function updateRecommendation() {
    const badge = document.querySelector("#analysis .recommendation");
    if (!badge || !currentCandidate) return;
    badge.className = `recommendation ${recommendationClass(currentCandidate.recommendation)}`;
    badge.innerText = currentCandidate.recommendation;
}

function updateInterview() {
    if (!currentCandidate) return;

    const fields = {
        "candidate-summary-name": currentCandidate.name,
        "candidate-summary-role": currentCandidate.role,
        "candidate-summary-match": `Match: ${Number(currentCandidate.match) || 0}%`,
        "candidate-summary-experience": `Experience: ${currentCandidate.experience}`,
        "candidate-summary-email": `Email: ${currentCandidate.email}`
    };

    Object.entries(fields).forEach(([id, value]) => {
        const element = document.getElementById(id);
        if (element) element.innerText = value;
    });

    const avatar = document.getElementById("candidate-summary-avatar");
    if (avatar) avatar.innerText = getInitials(currentCandidate.name);

    const technical = document.getElementById("technicalQuestions");
    const behaviour = document.getElementById("behaviourQuestions");
    if (technical) technical.innerHTML = "";
    if (behaviour) behaviour.innerHTML = "";
}

function updateReport() {
    if (!currentCandidate) return;

    const summary = document.getElementById("reportSummary");
    if (summary) {
        summary.innerText = `${currentCandidate.name} is being evaluated for ${currentCandidate.role}. The candidate has a ${Number(currentCandidate.match) || 0}% resume match with ${currentCandidate.experience} of experience. ${currentCandidate.summary}`;
    }

    const matchScore = document.getElementById("reportMatchScore");
    if (matchScore) matchScore.innerText = `${Number(currentCandidate.match) || 0}%`;

    const recommendationText = document.getElementById("reportRecommendationText");
    if (recommendationText) recommendationText.innerText = currentCandidate.recommendation;

    const recommendation = document.getElementById("reportRecommendation");
    if (recommendation) {
        recommendation.className = `recommendation ${recommendationClass(currentCandidate.recommendation)}`;
        recommendation.innerText = currentCandidate.recommendation;
    }

    updateList("reportStrengths", currentCandidate.strengths);
    updateList("reportMissingSkills", currentCandidate.missing);
}

function addAnalyzedCandidate(candidate) {
    const candidateWithId = { ...candidate, id: createCandidateId(candidate) };
    const existingIndex = candidates.findIndex(item => item.id === candidateWithId.id);

    if (existingIndex >= 0) {
        candidates[existingIndex] = { ...candidates[existingIndex], ...candidateWithId };
    } else {
        candidates.push(candidateWithId);
    }

    currentCandidate = candidates.find(item => item.id === candidateWithId.id);
    saveStoredCandidates();
    renderCandidateCards(document.getElementById("searchInput")?.value || "");
}

async function analyzeCandidate() {
    const fileInput = document.getElementById("resume-upload");
    const jdInput = document.getElementById("jd-input");

    if (!fileInput.files || fileInput.files.length === 0) {
        notify("Please upload a resume file first.");
        return;
    }

    if (!jdInput.value.trim()) {
        notify("Please enter a job description.");
        return;
    }

    showLoading("Analyzing resume with AI...");

    const formData = new FormData();
    formData.append("file", fileInput.files[0]);
    formData.append("job_description", jdInput.value);

    try {
        const response = await fetch(`${BACKEND_URL}/api/analyze`, {
            method: "POST",
            body: formData
        });

        if (!response.ok) throw new Error(`Analysis failed: ${response.status}`);

        const result = await response.json();
        const analyzedCandidate = {
            name: result.candidateName || "Unknown Candidate",
            role: result.jobTitle || "Software Engineer",
            email: result.email || "Not provided",
            experience: result.yearsExperience || "Not specified",
            location: result.location || "Not specified",
            match: result.matchScore || 0,
            recommendation: result.recommendation || "Consider",
            summary: result.summary || "No summary available from AI analysis.",
            strengths: result.strengths || ["No strengths listed"],
            missing: result.missingSkills || ["No missing skills listed"]
        };

        addAnalyzedCandidate(analyzedCandidate);
        updateAnalysis();
        updateInterview();
        updateReport();

        hideLoading();
        showPage("dashboard");
        notify("Analysis complete. Candidate added to Dashboard.");
    } catch (error) {
        console.error("Analysis error:", error);
        hideLoading();
        notify("Error analyzing resume: " + error.message);
    }
}

async function generateInterviewQuestions() {
    if (!currentCandidate) {
        notify("Please select or analyze a candidate first.");
        return;
    }

    const jdInput = document.getElementById("jd-input");
    const jobDescription = jdInput ? jdInput.value : DEFAULT_JOB_DESCRIPTION;

    showLoading("Generating interview questions with AI...");

    try {
        const response = await fetch(`${BACKEND_URL}/api/interview-questions`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ candidate: currentCandidate, jobDescription })
        });

        if (!response.ok) throw new Error(`Question generation failed: ${response.status}`);

        interviewData = await response.json();
        renderQuestions("technicalQuestions", interviewData.technical);
        renderQuestions("behaviourQuestions", interviewData.behaviour);

        hideLoading();
        notify("Interview questions generated successfully.");
    } catch (error) {
        console.error("Question generation error:", error);
        hideLoading();
        notify("Error generating questions: " + error.message);
    }
}

function renderQuestions(containerId, questions) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (!questions || questions.length === 0) {
        container.innerHTML = `
            <div class="question-item">
                <div class="question-number">!</div>
                <div class="question-content">
                    <h4>No questions generated.</h4>
                    <p class="question-description">Try generating questions again.</p>
                </div>
            </div>
        `;
        return;
    }

    container.innerHTML = questions.map((q, index) => `
        <div class="question-item">
            <div class="question-number">${index + 1}</div>
            <div class="question-content">
                <h4>${escapeHtml(q.question)}</h4>
                <p class="question-description"><span>Purpose:</span> ${escapeHtml(q.reason)}</p>
                <div class="expected-answer">
                    <strong>Expected Answer</strong>
                    <p>${escapeHtml(q.expected)}</p>
                </div>
            </div>
        </div>
    `).join("");
}

function applyDashboardSearch(keyword) {
    renderCandidateCards(keyword);
}

function downloadReport() {
    if (!currentCandidate) {
        notify("Please select or analyze a candidate first.");
        return;
    }

    const report = `
==================================================
HirePilot AI Candidate Report
==================================================

Candidate: ${currentCandidate.name}
Role: ${currentCandidate.role}
Experience: ${currentCandidate.experience}
Location: ${currentCandidate.location}
Email: ${currentCandidate.email}

--------------------------------------------------
Match Score: ${Number(currentCandidate.match) || 0}%
AI Recommendation: ${currentCandidate.recommendation}

--------------------------------------------------
Executive Summary:
${currentCandidate.summary}

--------------------------------------------------
Strengths:
${(currentCandidate.strengths || []).join("\n")}

--------------------------------------------------
Missing Skills:
${(currentCandidate.missing || []).join("\n")}

==================================================
Report Generated: ${new Date().toLocaleString()}
==================================================`;

    const blob = new Blob([report], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${currentCandidate.name}_Report.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    notify("Report downloaded.");
}

function resetUpload() {
    const resume = document.getElementById("resume-upload");
    const status = document.getElementById("upload-status");
    const jd = document.getElementById("jd-input");

    if (resume) resume.value = "";
    if (status) status.innerHTML = "";
    if (jd) jd.value = DEFAULT_JOB_DESCRIPTION;

    notify("Upload form has been reset.");
}

function initializeApp() {
    candidates = mergeCandidates(demoCandidates.map(candidate => ({ ...candidate, demo: true })), loadStoredCandidates());
    currentCandidate = candidates[0] || null;

    loadDefaultJobDescription();
    renderCandidateCards("");
    updateAnalysis();
    updateInterview();
    updateReport();
    showPage("dashboard");
    refreshIcons();

    document.querySelectorAll(".menu[data-page]").forEach(button => {
        button.addEventListener("click", () => showPage(button.dataset.page));
    });

    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
        searchInput.addEventListener("input", function() {
            if (currentPage === "dashboard") applyDashboardSearch(this.value);
        });
    }

    const resumeInput = document.getElementById("resume-upload");
    if (resumeInput) {
        resumeInput.addEventListener("change", function() {
            const status = document.getElementById("upload-status");
            if (status) status.innerText = this.files.length ? this.files[0].name : "";
        });
    }

    const notificationBtn = document.querySelector(".notification");
    if (notificationBtn) {
        notificationBtn.addEventListener("click", () => {
            notify(`HirePilot AI\n\nResume analysis ready.\nCandidate reports ready.\nAI interview generator ready.\nBackend connected.`);
        });
    }

    const downloadBtn = document.getElementById("downloadReportBtn");
    if (downloadBtn) downloadBtn.addEventListener("click", downloadReport);
}

window.showPage = showPage;
window.openCandidate = openCandidate;
window.handleCandidateCardKey = handleCandidateCardKey;
window.deleteCandidate = deleteCandidate;
window.analyzeCandidate = analyzeCandidate;
window.generateInterviewQuestions = generateInterviewQuestions;
window.downloadReport = downloadReport;
window.resetUpload = resetUpload;

document.addEventListener("DOMContentLoaded", initializeApp);

const loadingStyles = document.createElement("style");
loadingStyles.textContent = `
    #loadingOverlay {
        position: fixed;
        inset: 0;
        background: rgba(9, 9, 11, 0.85);
        backdrop-filter: blur(8px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
    }

    .loading-box {
        background: #111827;
        border: 1px solid #2B3444;
        border-radius: 18px;
        padding: 42px 50px;
        text-align: center;
        max-width: 400px;
        box-shadow: 0 10px 40px rgba(0,0,0,.35);
    }

    .loading-box h3 {
        margin: 16px 0 8px;
        font-size: 24px;
    }

    .loading-box p {
        color: #9CA3AF;
        margin-top: 8px;
        font-size: 14px;
    }

    .spinner {
        width: 48px;
        height: 48px;
        border: 4px solid #2B3444;
        border-top: 4px solid #4F46E5;
        border-radius: 50%;
        margin: 0 auto;
        animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
        to { transform: rotate(360deg); }
    }
`;
document.head.appendChild(loadingStyles);
