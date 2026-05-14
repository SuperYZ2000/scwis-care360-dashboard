const workflowStages = [
  {
    title: "Data ingestion & pre-processing",
    detail: "LMS, gym, dining, library, wearable/mobile app, and self-check-in data enter through API gateway.",
    count: "1,248 consent-checked records",
  },
  {
    title: "Risk identification & grading",
    detail: "BI and AI-assisted analytics detect sustained multi-source patterns over a minimum two-week period.",
    count: "66 signals scored",
  },
  {
    title: "Human review & decision-making",
    detail: "Licensed counselors review case context, confirm or dismiss risk, and document decisions.",
    count: "18 open reviews",
  },
  {
    title: "Tiered support execution",
    detail: "Care360 delivers only counselor-approved resources, outreach, appointments, or crisis support.",
    count: "23 support actions active",
  },
  {
    title: "Dual closed-loop optimization",
    detail: "Student feedback, counselor feedback, outcome data, bias audits, and performance reviews improve the system.",
    count: "5 optimization inputs",
  },
];

const journeyStages = [
  {
    color: "#0b4aaa",
    title: "1. Onboarding & Consent",
    subtitle: "Student-centered privacy control",
    cells: [
      ["Student actions", "Registers in Care360, reviews data usage, chooses opt-in or opt-out preferences."],
      ["System responses", "Explains data usage clearly, captures consent, activates personalized dashboard."],
      ["Privacy safeguards", "Explicit consent, granular control, data minimization by design."],
      ["Emotional state", "Empowered and in control of personal data and privacy."],
    ],
  },
  {
    color: "#166534",
    title: "2. Ongoing Engagement",
    subtitle: "Check-ins and wellness awareness",
    cells: [
      ["Student actions", "Completes check-ins, tracks trends, accesses self-guided resources."],
      ["System responses", "Delivers reminders, personalized insights, and relevant resources."],
      ["Privacy safeguards", "Collects only consented data, encrypts data in transit and at rest."],
      ["Emotional state", "Engaged and supported by proactive wellness resources."],
    ],
  },
  {
    color: "#5b21b6",
    title: "3. Support Outreach",
    subtitle: "Timely, human-led outreach",
    cells: [
      ["Student actions", "Receives outreach notification, chooses to respond, book, decline, or access crisis resources."],
      ["System responses", "Routes risk alert to licensed counselor and logs student response choice."],
      ["Privacy safeguards", "Risk alerts visible only to licensed counselors; no auto-interventions."],
      ["Emotional state", "Recognized and cared for without intrusive surveillance."],
    ],
  },
  {
    color: "#d94c00",
    title: "4. Support Service Utilization",
    subtitle: "Personalized support and services",
    cells: [
      ["Student actions", "Attends counseling, uses resources, provides feedback on services."],
      ["System responses", "Tracks service engagement, updates care plan, ensures continuity of care."],
      ["Privacy safeguards", "Human-in-the-loop only, confidential communications, role-based access."],
      ["Emotional state", "Supported, understood, and confident in care received."],
    ],
  },
  {
    color: "#087f8c",
    title: "5. Control & Feedback",
    subtitle: "Continuous improvement",
    cells: [
      ["Student actions", "Reviews dashboard, updates consent, manages sharing and account settings."],
      ["System responses", "Updates wellness metrics and improves services using feedback."],
      ["Privacy safeguards", "Right to withdraw consent at any time; retention limited to support services."],
      ["Emotional state", "Empowered and safe because the system respects privacy."],
    ],
  },
];

const cases = [
  {
    id: "RF-1042",
    student: "Student A-1842",
    risk: "critical",
    score: 92,
    sla: "Review now",
    sources: "LMS + dining + self check-in",
    entityPath: "Student -> Consent_Permission -> Wellness_CheckIn -> Risk_Flag -> Counselor_Review",
    rationale: [
      "Sustained two-week reduction in course access frequency.",
      "Dining frequency dropped below the student's personal baseline for 9 days.",
      "Voluntary check-in reported high stress and low sleep twice this week.",
    ],
    privacy: "Re-identification is permitted only for the assigned licensed counselor because this is a critical case.",
    action: "Tier 4 crisis intervention review. Confirm context before activating established emergency protocol.",
  },
  {
    id: "RF-1039",
    student: "Student B-3390",
    risk: "high",
    score: 81,
    sla: "Due in 7 hours",
    sources: "Library + LMS + gym",
    entityPath: "Student -> Consent_Permission -> Wellness_CheckIn -> Risk_Flag -> Counselor_Review",
    rationale: [
      "Late-night library pattern increased while LMS engagement declined.",
      "Gym visits changed from regular weekly usage to no visits over 14 days.",
      "No single data point triggered the flag; the signal is multi-source and sustained.",
    ],
    privacy: "The counselor sees a one-page case summary; university administrators see aggregate trend data only.",
    action: "Tier 3 counselor outreach and appointment invitation if the counselor confirms the risk.",
  },
  {
    id: "RF-1031",
    student: "Student C-7718",
    risk: "medium",
    score: 64,
    sla: "Due tomorrow",
    sources: "Self check-in + LMS",
    entityPath: "Student -> Consent_Permission -> Wellness_CheckIn -> Risk_Flag",
    rationale: [
      "Repeated self-reported stress elevation during the last two check-ins.",
      "Assignment access pattern shifted close to submission deadlines.",
      "Pattern meets the threshold for a supportive in-app invitation, not direct outreach.",
    ],
    privacy: "The student may dismiss the invitation or opt out without losing wellness resource access.",
    action: "Tier 2 non-compulsory in-app support invitation after counselor approval.",
  },
  {
    id: "RF-1026",
    student: "Student D-0254",
    risk: "low",
    score: 38,
    sla: "No SLA",
    sources: "Self check-in",
    entityPath: "Student -> Consent_Permission -> Wellness_CheckIn",
    rationale: [
      "Temporary stress increase during midterm period.",
      "No cross-source risk escalation detected.",
      "Appropriate for self-guided resource recommendation.",
    ],
    privacy: "No counselor outreach is triggered; the student remains in control of resources and consent.",
    action: "Tier 1 self-guided sleep and stress management resource card.",
  },
];

const entities = [
  ["Student", "Student_ID", "University ID, profile fields, enrollment status, created/updated timestamps."],
  ["Consent_Permission", "Consent_ID", "Data category, consent type, status, opt-in/opt-out flag, revocation date."],
  ["Wellness_CheckIn", "CheckIn_ID", "Mood, sleep, stress, activity, optional notes, source, created timestamp."],
  ["Risk_Flag", "Risk_Flag_ID", "Risk type, risk level, risk score, detected time, AI model used, status."],
  ["Counselor_Review", "Review_ID", "Risk confirmation, notes, recommendation, review status, counselor ID."],
  ["Intervention_Action", "Action_ID", "Intervention type, action details, assigned staff, status, follow-up date."],
  ["System_Audit_Log", "Log_ID", "Entity type, entity ID, action, actor, timestamp, IP address, JSON details."],
];

const roleProfiles = {
  counselor: {
    name: "Licensed Counselor",
    role: "RBAC: Counselor workspace",
    initials: "LC",
  },
  admin: {
    name: "University Administrator",
    role: "RBAC: Administrator workspace",
    initials: "UA",
  },
  analyst: {
    name: "BI Analyst",
    role: "RBAC: De-identified analytics",
    initials: "BI",
  },
  student: {
    name: "Student Preview",
    role: "RBAC: Own data only",
    initials: "ST",
  },
};

const loginView = document.querySelector("#loginView");
const appView = document.querySelector("#appView");
const loginForm = document.querySelector("#loginForm");
const loginError = document.querySelector("#loginError");
const sidebar = document.querySelector("#sidebar");
const workspaceTitle = document.querySelector("#workspaceTitle");
const userInitials = document.querySelector("#userInitials");
const userName = document.querySelector("#userName");
const userRole = document.querySelector("#userRole");
const navButtons = document.querySelectorAll(".nav-item");
const views = document.querySelectorAll(".view");

function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function riskLabel(risk) {
  return risk.charAt(0).toUpperCase() + risk.slice(1);
}

function setView(viewId) {
  views.forEach((view) => view.classList.toggle("active-view", view.id === viewId));
  navButtons.forEach((button) => button.classList.toggle("active", button.dataset.view === viewId));
  sidebar.classList.remove("open");
  const label = document.querySelector(`.nav-item[data-view="${viewId}"]`)?.textContent.trim();
  workspaceTitle.textContent = label ? `SCWIS Care360 Admin Dashboard - ${label}` : "SCWIS Care360 Admin Dashboard";
}

function renderWorkflowStages() {
  const container = document.querySelector("#stageList");
  container.innerHTML = workflowStages
    .map(
      (stage, index) => `
        <div class="stage-item">
          <span class="stage-index">${index + 1}</span>
          <div>
            <strong>${stage.title}</strong>
            <span>${stage.detail}</span>
            <span>${stage.count}</span>
          </div>
        </div>
      `,
    )
    .join("");
}

function renderJourney() {
  const container = document.querySelector("#journeyBoard");
  container.innerHTML = journeyStages
    .map(
      (stage) => `
        <div class="journey-column">
          <div class="journey-head" style="background:${stage.color}">
            <strong>${stage.title}</strong>
            <span>${stage.subtitle}</span>
          </div>
          ${stage.cells
            .map(
              ([label, text]) => `
                <div class="journey-cell">
                  <i data-lucide="${label === "Emotional state" ? "heart" : label === "Privacy safeguards" ? "shield-lock" : label === "System responses" ? "monitor-cog" : "user-round"}"></i>
                  <div>
                    <strong>${label}</strong>
                    <span>${text}</span>
                  </div>
                </div>
              `,
            )
            .join("")}
        </div>
      `,
    )
    .join("");
}

function renderCases() {
  const list = document.querySelector("#caseList");
  list.innerHTML = cases
    .map(
      (item) => `
        <div class="case-row" data-case="${item.id}" role="button" tabindex="0">
          <button type="button" aria-label="Open ${item.id}">
            <span class="case-main">
              <strong>${item.id} - ${item.student}</strong>
              <span class="case-meta">${item.sources} | ${item.sla}</span>
            </span>
          </button>
          <span class="risk ${item.risk}">${riskLabel(item.risk)}</span>
          <strong>${item.score}</strong>
        </div>
      `,
    )
    .join("");

  list.querySelectorAll(".case-row").forEach((row) => {
    row.addEventListener("click", () => selectCase(row.dataset.case));
    row.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectCase(row.dataset.case);
      }
    });
  });
  selectCase(cases[0].id);
}

function selectCase(id) {
  const item = cases.find((entry) => entry.id === id) || cases[0];
  document.querySelectorAll(".case-row").forEach((row) => {
    row.classList.toggle("selected", row.dataset.case === item.id);
  });

  document.querySelector("#caseDetail").innerHTML = `
    <div class="panel-head">
      <div>
        <p class="eyebrow">Human-in-the-loop review</p>
        <h3>${item.id} - ${riskLabel(item.risk)} risk - Score ${item.score}</h3>
      </div>
      <span class="risk ${item.risk}">${riskLabel(item.risk)}</span>
    </div>
    <div class="detail-stack">
      <div class="detail-banner">
        <strong>${item.student}</strong>
        <p>${item.action}</p>
      </div>
      <div>
        <p class="eyebrow">Plain-language AI rationale</p>
        <div class="explain-list">
          ${item.rationale.map((text) => `<div><strong>${text}</strong><span>Decision-support signal only; not a diagnosis.</span></div>`).join("")}
        </div>
      </div>
      <div class="detail-banner">
        <strong>ER path</strong>
        <p>${item.entityPath}</p>
      </div>
      <div class="detail-banner">
        <strong>Privacy boundary</strong>
        <p>${item.privacy}</p>
      </div>
      <div>
        <p class="eyebrow">Tiered support framework</p>
        <div class="tier-list">
          <div><strong>Tier 1: Low risk</strong><span>Self-guided resources with no counselor outreach.</span></div>
          <div><strong>Tier 2: Medium risk</strong><span>Counselor-approved, non-compulsory in-app invitation.</span></div>
          <div><strong>Tier 3: High risk</strong><span>Personalized counselor outreach and appointment offer.</span></div>
          <div><strong>Tier 4: Critical risk</strong><span>Established crisis response protocol after professional confirmation.</span></div>
        </div>
      </div>
      <div class="case-actions">
        <button class="case-action" type="button"><i data-lucide="check-circle-2"></i> Approve support plan</button>
        <button class="case-action secondary" type="button"><i data-lucide="x-circle"></i> Mark false positive</button>
        <button class="case-action secondary" type="button"><i data-lucide="file-pen-line"></i> Add review note</button>
      </div>
    </div>
  `;
  refreshIcons();
}

function renderEdgeNodes() {
  const grid = document.querySelector("#edgeGrid");
  grid.innerHTML = Array.from({ length: 12 }, (_, index) => {
    const nodeNumber = String(index + 1).padStart(2, "0");
    const deadzone = index >= 8 ? " deadzone" : "";
    return `<div class="edge-node${deadzone}" title="Edge node ${nodeNumber}">${nodeNumber}</div>`;
  }).join("");
}

function renderEntities() {
  const grid = document.querySelector("#entityGrid");
  grid.innerHTML = entities
    .map(
      ([name, key, detail]) => `
        <div class="entity-card">
          <code>${name}</code>
          <strong>${key}</strong>
          <span>${detail}</span>
        </div>
      `,
    )
    .join("");
}

function applyRole(roleKey) {
  const profile = roleProfiles[roleKey] || roleProfiles.counselor;
  userInitials.textContent = profile.initials;
  userName.textContent = profile.name;
  userRole.textContent = profile.role;
}

function handleLogin(event) {
  event.preventDefault();
  const email = document.querySelector("#email").value.trim();
  const password = document.querySelector("#password").value;
  const role = document.querySelector("#role").value;

  if (!email.includes("@") || password.length < 6) {
    loginError.textContent = "Use the demo login or another valid university account.";
    return;
  }

  loginError.textContent = "";
  applyRole(role);
  loginView.classList.add("hidden");
  appView.classList.remove("hidden");
  setView(role === "student" ? "journey" : "operations");
  refreshIcons();
}

loginForm.addEventListener("submit", handleLogin);
document.querySelector(".primary-button").addEventListener("click", handleLogin);

document.querySelector("#logoutButton").addEventListener("click", () => {
  document.body.classList.remove("screenshot-mode");
  appView.classList.add("hidden");
  loginView.classList.remove("hidden");
});

document.querySelector("#menuButton").addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

document.querySelector("#exportButton").addEventListener("click", () => {
  document.body.classList.toggle("screenshot-mode");
});

navButtons.forEach((button) => {
  button.addEventListener("click", () => setView(button.dataset.view));
});

renderWorkflowStages();
renderJourney();
renderCases();
renderEdgeNodes();
renderEntities();
refreshIcons();
