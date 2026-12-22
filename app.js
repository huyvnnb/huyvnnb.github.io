import { portfolioLocales } from "./data/portfolio-data.js";

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

let currentLang = "en";
let activeProjectId = null;
let activeTab = "executive";
let toastTimer = null;

function getLocale() {
  return portfolioLocales[currentLang] || portfolioLocales.en;
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2200);
}

function copyText(text, label) {
  const { ui } = getLocale();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(
      () => showToast(`${label} ${ui.copied}`),
      () => showToast(ui.copyFailed)
    );
  }
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function updateThemeLabel() {
  const { ui } = getLocale();
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  $("#theme-label").textContent = isDark ? ui.themeLight : ui.themeDark;
}

function initTheme() {
  const saved = localStorage.getItem("portfolio-theme");
  const preferred =
    saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", preferred);

  $("#theme-toggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
    updateThemeLabel();
  });
}

function initLanguage() {
  const saved = localStorage.getItem("portfolio-lang");
  currentLang = saved === "vi" || saved === "en" ? saved : "en";

  $$(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      if (lang === currentLang) return;
      currentLang = lang;
      localStorage.setItem("portfolio-lang", lang);
      renderAll();
    });
  });
}

function renderStaticUi() {
  const data = getLocale();
  const { ui, profile } = data;

  document.documentElement.lang = currentLang;
  document.title = data.pageTitle;

  $$(".lang-btn").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === currentLang));
  });

  $("#nav-experience").textContent = ui.nav.experience;
  $("#nav-projects").textContent = ui.nav.projects;
  $("#nav-skills").textContent = ui.nav.skills;
  $("#nav-education").textContent = ui.nav.education;

  $("#hero-projects-btn").textContent = ui.heroProjectsBtn;
  $("#hero-contact-btn").textContent = ui.heroContactBtn;
  $("#hero-contact-btn").href = `mailto:${profile.email}`;

  $("#heading-experience").textContent = ui.sections.experience;
  $("#heading-projects").textContent = ui.sections.projects;
  $("#projects-note").textContent = ui.sections.projectsNote;
  $("#heading-skills").textContent = ui.sections.skills;
  $("#heading-education").textContent = ui.sections.education;

  $("#footer-copy").textContent = ui.footerCopy;

  $$(".tab-btn").forEach((btn) => {
    const key = btn.getAttribute("data-tab");
    if (ui.modal.tabs[key]) {
      btn.textContent = ui.modal.tabs[key];
    }
  });
  $("#modal-repo-link").textContent = ui.modal.githubRepo;
  $("#modal-md-link").textContent = ui.modal.markdownDossier;
  $("#modal-done").textContent = ui.modal.close;

  updateThemeLabel();
}

function renderHero() {
  const { profile, ui } = getLocale();
  $("#hero-availability").textContent = profile.availability;
  $("#hero-name").textContent = profile.name;
  $("#hero-title").textContent = profile.title;
  $("#hero-summary").textContent = profile.summary;

  const meta = $("#hero-meta");
  meta.innerHTML = `
    <li><button type="button" id="copy-email">${escapeHtml(profile.email)} (${escapeHtml(ui.copyHint)})</button></li>
    <li><a href="${escapeHtml(profile.github)}" target="_blank" rel="noopener">${escapeHtml(profile.githubHandle)} ↗</a></li>
    <li>${escapeHtml(profile.location)}</li>
  `;

  $("#copy-email").addEventListener("click", () => copyText(profile.email, ui.emailLabel));
}

function renderExperience() {
  const { experience } = getLocale();
  const container = $("#experience-list");
  container.innerHTML = experience
    .map(
      (exp) => `
      <article class="editorial-item">
        <div class="item-period">${escapeHtml(exp.period)}</div>
        <div>
          <h3 class="item-heading">${escapeHtml(exp.company)}</h3>
          <p class="item-sub">${escapeHtml(exp.role)}</p>
          <ul class="bullet-list">
            ${exp.highlights
              .map(
                (h) =>
                  `<li><strong>${escapeHtml(h.label)}:</strong> ${escapeHtml(h.detail)}</li>`
              )
              .join("")}
          </ul>
          <div class="tag-row">
            ${exp.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function renderProjects() {
  const { projects, ui } = getLocale();
  const container = $("#projects-list");
  container.innerHTML = projects
    .map(
      (proj) => `
      <article class="project-card" data-project-id="${escapeHtml(proj.id)}">
        <div class="project-top">
          <div>
            <div class="project-title-row">
              <h3 class="project-title">${escapeHtml(proj.title)}</h3>
              ${
                proj.repoUrl
                  ? `<a href="${escapeHtml(proj.repoUrl)}" target="_blank" rel="noopener" class="repo-link">${escapeHtml(ui.projectActions.github)}</a>`
                  : ""
              }
            </div>
            <p class="project-subtitle">${escapeHtml(proj.subtitle)} · ${escapeHtml(proj.role)}</p>
          </div>
          <span class="item-period">${escapeHtml(proj.period)}</span>
        </div>

        <p class="project-brief">${escapeHtml(proj.brief)}</p>

        <div class="tag-row">
          ${proj.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
        </div>

        <div class="project-footer">
          <div class="showcase-triggers" aria-label="Quick showcase views">
            <button type="button" class="pill-trigger" data-open="${escapeHtml(proj.id)}" data-tab="executive">
              ${escapeHtml(ui.projectActions.executive)}
            </button>
            <button type="button" class="pill-trigger" data-open="${escapeHtml(proj.id)}" data-tab="deepDive">
              ${escapeHtml(ui.projectActions.deepDive)}
            </button>
            <button type="button" class="pill-trigger" data-open="${escapeHtml(proj.id)}" data-tab="architecture">
              ${escapeHtml(ui.projectActions.architecture)}
            </button>
            <button type="button" class="pill-trigger" data-open="${escapeHtml(proj.id)}" data-tab="star">
              ${escapeHtml(ui.projectActions.star)}
            </button>
          </div>

          <button type="button" class="open-dossier-btn" data-open="${escapeHtml(proj.id)}" data-tab="executive">
            ${escapeHtml(ui.projectActions.openShowcase)}
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

function renderSkills() {
  const { skills } = getLocale();
  const container = $("#skills-grid");
  container.innerHTML = skills
    .map(
      (group) => `
      <div class="skill-row">
        <div class="skill-category">${escapeHtml(group.category)}</div>
        <div class="skill-items">${escapeHtml(group.items.join(" · "))}</div>
      </div>
    `
    )
    .join("");
}

function renderEducation() {
  const { education, certificates } = getLocale();
  $("#education-block").innerHTML = `
    <article class="editorial-item">
      <div class="item-period">${escapeHtml(education.period)}</div>
      <div>
        <h3 class="item-heading">${escapeHtml(education.school)}</h3>
        <p class="item-sub">${escapeHtml(education.major)} · ${escapeHtml(education.gpa)}</p>
      </div>
    </article>
  `;

  $("#certificates-block").innerHTML = certificates
    .map(
      (cert) => `
      <div class="cert-row">
        <div class="item-period">${escapeHtml(cert.year)}</div>
        <div>
          <span class="cert-title">${escapeHtml(cert.title)}</span>
          <span class="cert-issuer">— ${escapeHtml(cert.issuer)}</span>
        </div>
      </div>
    `
    )
    .join("");
}

/* ---------- Showcase Modal ---------- */
function getActiveProject() {
  if (!activeProjectId) return null;
  return getLocale().projects.find((p) => p.id === activeProjectId) || null;
}

function renderModalHeader() {
  const project = getActiveProject();
  if (!project) return;

  $("#modal-meta").textContent = `${project.role} · ${project.period}`;
  $("#modal-title").textContent = project.title;
  $("#modal-subtitle").textContent = project.subtitle;
  $("#modal-md-link").href = project.showcaseFile;

  const repoLink = $("#modal-repo-link");
  if (project.repoUrl) {
    repoLink.href = project.repoUrl;
    repoLink.hidden = false;
  } else {
    repoLink.hidden = true;
  }
}

function renderModalBody() {
  const project = getActiveProject();
  if (!project) return;
  const { ui } = getLocale();
  const m = ui.modal;
  const body = $("#modal-body");

  if (activeTab === "executive") {
    body.innerHTML = `
      <h4 class="modal-section-label">${escapeHtml(m.execHeading)}</h4>
      ${project.executive.summary.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}

      <h4 class="modal-section-label">${escapeHtml(m.impactHeading)}</h4>
      <table class="impact-table">
        <thead>
          <tr>
            <th>${escapeHtml(m.impactCols[0])}</th>
            <th>${escapeHtml(m.impactCols[1])}</th>
            <th>${escapeHtml(m.impactCols[2])}</th>
          </tr>
        </thead>
        <tbody>
          ${project.executive.impact
            .map(
              (row) => `
              <tr>
                <td>${escapeHtml(row.dimension)}</td>
                <td>${escapeHtml(row.mechanism)}</td>
                <td>${escapeHtml(row.value)}</td>
              </tr>
            `
            )
            .join("")}
        </tbody>
      </table>
    `;
    return;
  }

  if (activeTab === "deepDive") {
    body.innerHTML = `
      <h4 class="modal-section-label">${escapeHtml(m.challengesHeading)}</h4>
      <ul class="bullet-list" style="margin-top:0; margin-bottom: 24px;">
        ${project.deepDive.challenges.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}
      </ul>

      <h4 class="modal-section-label">${escapeHtml(m.decisionsHeading)}</h4>
      <div class="decision-list">
        ${project.deepDive.decisions
          .map(
            (d) => `
            <div class="decision-item">
              <h4>${escapeHtml(d.title)}</h4>
              <p>${escapeHtml(d.detail)}</p>
            </div>
          `
          )
          .join("")}
      </div>
    `;
    return;
  }

  if (activeTab === "architecture") {
    body.innerHTML = `
      <h4 class="modal-section-label">${escapeHtml(m.archHeading)}</h4>
      <div class="diagram-frame">${project.diagramSvg}</div>

      <div class="mermaid-header">
        <span class="modal-section-label" style="margin:0;">${escapeHtml(m.mermaidSource)}</span>
        <button type="button" id="copy-mermaid" class="pill-trigger">${escapeHtml(m.copyMermaid)}</button>
      </div>
      <pre class="code-block"><code>${escapeHtml(project.mermaid)}</code></pre>
    `;

    $("#copy-mermaid").addEventListener("click", () => {
      copyText(project.mermaid, ui.mermaidLabel);
    });
    return;
  }

  if (activeTab === "star") {
    const s = project.star;
    const labels = m.starLabels;
    body.innerHTML = `
      <h4 class="modal-section-label">${escapeHtml(m.starHeading)}</h4>
      <div class="star-grid">
        <div class="star-item">
          <div class="star-label">${escapeHtml(labels.situation)}</div>
          <p>${escapeHtml(s.situation)}</p>
        </div>
        <div class="star-item">
          <div class="star-label">${escapeHtml(labels.task)}</div>
          <p>${escapeHtml(s.task)}</p>
        </div>
        <div class="star-item">
          <div class="star-label">${escapeHtml(labels.action)}</div>
          <p>${escapeHtml(s.action)}</p>
        </div>
        <div class="star-item">
          <div class="star-label">${escapeHtml(labels.result)}</div>
          <p>${escapeHtml(s.result)}</p>
        </div>
      </div>
    `;
  }
}

function setActiveTab(tabName) {
  activeTab = tabName;
  $$(".tab-btn").forEach((btn) => {
    const isSelected = btn.getAttribute("data-tab") === tabName;
    btn.setAttribute("aria-selected", String(isSelected));
  });
  renderModalBody();
}

function openShowcaseModal(projectId, tabName = "executive") {
  activeProjectId = projectId;
  renderModalHeader();
  setActiveTab(tabName);
  $("#showcase-modal").hidden = false;
  document.body.style.overflow = "hidden";
}

function closeShowcaseModal() {
  $("#showcase-modal").hidden = true;
  document.body.style.overflow = "";
}

function initEvents() {
  $("#projects-list").addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-open]");
    if (!trigger) return;
    const projectId = trigger.getAttribute("data-open");
    const tab = trigger.getAttribute("data-tab") || "executive";
    openShowcaseModal(projectId, tab);
  });

  $("#modal-close").addEventListener("click", closeShowcaseModal);
  $("#modal-done").addEventListener("click", closeShowcaseModal);

  $("#showcase-modal").addEventListener("click", (event) => {
    if (event.target === $("#showcase-modal")) {
      closeShowcaseModal();
    }
  });

  $$(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setActiveTab(btn.getAttribute("data-tab"));
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !$("#showcase-modal").hidden) {
      closeShowcaseModal();
    }
  });
}

function renderAll() {
  renderStaticUi();
  renderHero();
  renderExperience();
  renderProjects();
  renderSkills();
  renderEducation();

  if (!$("#showcase-modal").hidden && activeProjectId) {
    renderModalHeader();
    renderModalBody();
  }
}

function init() {
  initTheme();
  initLanguage();
  initEvents();
  renderAll();
}

init();
