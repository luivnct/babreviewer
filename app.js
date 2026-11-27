/* =========================================================
   BABREVIEWER — Application Bootstrap, Navigation & Landing
   ========================================================= */

window.BAB = window.BAB || {};

BAB.App = (function () {
  function applyTheme(theme) {
    const safe = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", safe);
    BAB.Storage.setGlobalTheme(safe);

    const labelEl = document.getElementById("theme-toggle-label");
    if (labelEl) labelEl.textContent = safe === "dark" ? "Light Mode" : "Dark Mode";

    const iconHtml =
      safe === "dark"
        ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`
        : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;

    document.querySelectorAll(".theme-icon-slot").forEach((slot) => {
      slot.innerHTML = iconHtml;
    });
  }

  function applyMotionPreference() {
    const user = BAB.Storage.getActiveUserData();
    const animEnabled = !user || !user.settings || user.settings.mascotAnimations !== false;
    document.body.classList.toggle("reduce-motion", !animEnabled);
  }

  function renderLanding(container) {
    const isLoggedIn = Boolean(BAB.Storage.getActiveUserId());
    container.innerHTML = `
      <div class="hero-card mb-3">
        <div>
          <span class="badge mb-1">Interactive Study Platform</span>
          <h1 class="hero-title">BABREVIEWER</h1>
          <p style="font-size:1.05rem;">
            <strong>Learn. Practice. Achieve.</strong> Master Basic Circuit Analysis and Soldering &amp; Electronic Circuit Assembly with organized reviewer notes, practice quizzes, timed formal exams, and your 2D study buddy <strong>Babi</strong>.
          </p>
          <div class="flex-row mt-2">
            ${
              isLoggedIn
                ? `<a href="#/dashboard" class="btn btn-primary btn-lg">Go to Dashboard</a>
                   <a href="#/reviewer" class="btn btn-secondary btn-lg">Open Reviewer</a>`
                : `<a href="#/register" class="btn btn-primary btn-lg">Create Free Local Account</a>
                   <a href="#/login" class="btn btn-secondary btn-lg">Log In</a>`
            }
          </div>
        </div>
        <div id="landing-mascot-slot"></div>
      </div>

      <div class="grid grid-3">
        <div class="card">
          <h3>Complete Source Reviewer</h3>
          <p>All 18 slides of Basic Circuit Analysis and all 31 pages of Soldering, Desoldering &amp; Assembly organized with formulas, examples, and search.</p>
        </div>
        <div class="card">
          <h3>Practice &amp; Formal Exams</h3>
          <p>Practice mode gives instant feedback and explanations; Formal Exam mode tests you with a countdown timer and post-exam review.</p>
        </div>
        <div class="card">
          <h3>XP, Badges &amp; Babi Gear</h3>
          <p>Earn XP for completing topics, quizzes, and exams, build your daily study streak, and unlock accessories for Babi.</p>
        </div>
      </div>
    `;

    BAB.Mascot.renderWidget(document.getElementById("landing-mascot-slot"), {
      state: "happy",
      message: "Hi! I'm Babi! Ready to review circuits and soldering together?"
    });
  }

  function updateChrome(activeRoute) {
    const user = BAB.Storage.getActiveUserData();
    const isLoggedIn = Boolean(user);
    const navEl = document.getElementById("sidebar-nav");
    const userCard = document.getElementById("sidebar-user-card");
    const logoutBtn = document.getElementById("sidebar-logout-btn");
    const esc = BAB.Utils.escapeHtml;

    if (userCard && logoutBtn) {
      if (isLoggedIn) {
        userCard.hidden = false;
        logoutBtn.hidden = false;
        document.getElementById("sidebar-avatar").textContent = user.profile.fullName.charAt(0).toUpperCase();
        document.getElementById("sidebar-username").textContent = user.profile.fullName;
        const lvl = BAB.Rewards.getLevelState(user.levelInfo.totalXp);
        document.getElementById("sidebar-level").textContent = `Level ${lvl.level} · ${user.levelInfo.totalXp} XP`;
      } else {
        userCard.hidden = true;
        logoutBtn.hidden = true;
      }
    }

    const link = (route, label) =>
      `<a href="#/${route}" class="nav-link ${activeRoute === route ? "active" : ""}">${esc(label)}</a>`;

    if (navEl) {
      if (!isLoggedIn) {
        navEl.innerHTML = `
          <div class="nav-section-label">Welcome</div>
          ${link("landing", "Home")}
          ${link("login", "Log In")}
          ${link("register", "Register")}
        `;
      } else {
        navEl.innerHTML = `
          <div class="nav-section-label">Learn</div>
          ${link("dashboard", "Dashboard")}
          ${link("reviewer", "Reviewer Hub")}
          ${link("module1", "Module 1: Circuits")}
          ${link("module2", "Module 2: Soldering")}

          <div class="nav-section-label">Assess</div>
          ${link("quiz", "Practice Quiz")}
          ${link("examination", "Formal Examination")}
          ${link("results", "Latest Results")}

          <div class="nav-section-label">Progress</div>
          ${link("progress", "Progress & XP")}
          ${link("achievements", "Achievements")}
          ${link("quiz-history", "Quiz History")}
          ${link("exam-history", "Exam History")}

          <div class="nav-section-label">Account</div>
          ${link("profile", "Profile & Mascot")}
          ${link("settings", "Settings")}
        `;
      }
    }

    // Close mobile sidebar on route change
    document.getElementById("sidebar")?.classList.remove("open");
    document.getElementById("sidebar-overlay")?.classList.remove("open");
    const overlay = document.getElementById("sidebar-overlay");
    if (overlay) overlay.hidden = true;
  }

  function registerRoutes() {
    BAB.Router.register("landing", renderLanding);
    BAB.Router.register("register", BAB.Auth.renderRegister);
    BAB.Router.register("login", BAB.Auth.renderLogin);
    BAB.Router.register("dashboard", BAB.Dashboard.render);
    BAB.Router.register("reviewer", BAB.Reviewer.renderHub);
    BAB.Router.register("module1", (c, p) => BAB.Reviewer.renderModule(c, "module1", p));
    BAB.Router.register("module2", (c, p) => BAB.Reviewer.renderModule(c, "module2", p));
    BAB.Router.register("quiz", BAB.Quiz.renderSetup);
    BAB.Router.register("examination", BAB.Examination.renderSetup);
    BAB.Router.register("results", BAB.Results.render);
    BAB.Router.register("progress", BAB.Progress.renderProgress);
    BAB.Router.register("achievements", BAB.Achievements.render);
    BAB.Router.register("quiz-history", BAB.Progress.renderQuizHistory);
    BAB.Router.register("exam-history", BAB.Progress.renderExamHistory);
    BAB.Router.register("profile", BAB.User.renderProfile);
    BAB.Router.register("settings", BAB.Settings.render);
  }

  function initChromeEvents() {
    const toggleTheme = () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      applyTheme(current === "dark" ? "light" : "dark");
    };

    document.getElementById("theme-toggle-btn")?.addEventListener("click", toggleTheme);
    document.getElementById("mobile-theme-btn")?.addEventListener("click", toggleTheme);
    document.getElementById("sidebar-logout-btn")?.addEventListener("click", () => BAB.Auth.logout());

    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebar-overlay");
    const menuBtn = document.getElementById("mobile-menu-btn");

    const openDrawer = () => {
      sidebar?.classList.add("open");
      if (overlay) {
        overlay.hidden = false;
        overlay.classList.add("open");
      }
      menuBtn?.setAttribute("aria-expanded", "true");
    };

    const closeDrawer = () => {
      sidebar?.classList.remove("open");
      if (overlay) {
        overlay.classList.remove("open");
        overlay.hidden = true;
      }
      menuBtn?.setAttribute("aria-expanded", "false");
    };

    menuBtn?.addEventListener("click", openDrawer);
    document.getElementById("sidebar-close-btn")?.addEventListener("click", closeDrawer);
    overlay?.addEventListener("click", closeDrawer);

    document.getElementById("modal-close-btn")?.addEventListener("click", BAB.Utils.closeModal);
    document.getElementById("modal-backdrop")?.addEventListener("click", BAB.Utils.closeModal);
  }

  function init() {
    try {
      applyTheme(BAB.Storage.getGlobalTheme());
      applyMotionPreference();
      initChromeEvents();
      registerRoutes();
      BAB.Router.init();
    } catch (err) {
      console.error("App init error:", err);
      const container = document.getElementById("page-container");
      if (container) {
        container.innerHTML = `<div class="card"><h2>Initialization Error</h2><p>${BAB.Utils.escapeHtml(err.message || String(err))}</p></div>`;
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  return {
    applyTheme,
    applyMotionPreference,
    updateChrome
  };
})();
