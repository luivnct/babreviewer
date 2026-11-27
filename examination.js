/* =========================================================
   BABREVIEWER — Formal Examination Mode
   ========================================================= */

window.BAB = window.BAB || {};

BAB.Examination = (function () {
  let activeExam = null;
  let timerHandle = null;

  function clearTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  }

  function renderSetup(container) {
    clearTimer();
    activeExam = null;

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1>Formal Examination</h1>
          <p class="page-subtitle">Timed assessment mode. Answers and explanations are withheld until you submit.</p>
        </div>
        <a href="#/exam-history" class="btn btn-secondary">Exam History</a>
      </div>

      <div id="exam-setup-mascot" class="mb-2"></div>

      <div class="card" style="max-width:640px;">
        <h2>Examination Rules &amp; Configuration</h2>
        <ul class="mt-1 mb-2" style="padding-left:1.25rem;color:var(--text-secondary);">
          <li>Countdown timer runs continuously and auto-submits when time reaches 00:00.</li>
          <li>No instant answer feedback or mascot hints are shown during the exam.</li>
          <li>Passing score is <strong>70%</strong> (+30 XP, plus +10 XP for 90–99% or +20 XP for 100%).</li>
        </ul>

        <form id="exam-setup-form">
          <div class="form-group">
            <label class="form-label" for="exam-module-select">Examination Scope</label>
            <select id="exam-module-select" class="form-select">
              <option value="all" selected>Comprehensive (Module 1 &amp; Module 2)</option>
              <option value="module1">Module 1 Only — Basic Circuit Analysis</option>
              <option value="module2">Module 2 Only — Soldering &amp; Circuit Assembly</option>
            </select>
          </div>

          <div class="grid grid-2">
            <div class="form-group">
              <label class="form-label" for="exam-count-select">Questions</label>
              <select id="exam-count-select" class="form-select">
                <option value="10">10 Questions</option>
                <option value="15" selected>15 Questions</option>
                <option value="20">20 Questions</option>
                <option value="30">30 Questions</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="exam-time-select">Time Limit</label>
              <select id="exam-time-select" class="form-select">
                <option value="600">10 Minutes</option>
                <option value="900" selected>15 Minutes</option>
                <option value="1500">25 Minutes</option>
              </select>
            </div>
          </div>

          <button type="submit" class="btn btn-primary btn-lg">Begin Formal Examination</button>
        </form>
      </div>
    `;

    BAB.Mascot.renderWidget(document.getElementById("exam-setup-mascot"), {
      state: "idle",
      compact: true,
      examMode: true,
      message: "During the exam, I'll stay quiet beside you so you can concentrate fully."
    });

    document.getElementById("exam-setup-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const moduleFilter = document.getElementById("exam-module-select").value;
      const count = parseInt(document.getElementById("exam-count-select").value, 10);
      const durationSec = parseInt(document.getElementById("exam-time-select").value, 10);
      startExam({ moduleFilter, count, durationSec }, container);
    });
  }

  function startExam(config, container) {
    const questions = BAB.Questions.buildSet({
      moduleFilter: config.moduleFilter,
      topicFilter: "all",
      count: config.count
    });
    if (!questions.length) {
      BAB.Utils.showToast("No questions available for that scope.", "warning");
      return;
    }

    activeExam = {
      attemptId: BAB.Utils.uid("exam"),
      config,
      questions,
      currentIndex: 0,
      answers: {},
      remainingSec: config.durationSec,
      startedAt: Date.now(),
      submitted: false
    };

    renderExamView(container);

    clearTimer();
    timerHandle = setInterval(() => {
      if (!activeExam || activeExam.submitted) {
        clearTimer();
        return;
      }
      activeExam.remainingSec -= 1;
      const timerEl = document.getElementById("exam-timer-display");
      if (timerEl) {
        timerEl.textContent = BAB.Utils.formatDuration(activeExam.remainingSec);
        if (activeExam.remainingSec <= 60) timerEl.classList.add("urgent");
      }
      if (activeExam.remainingSec <= 0) {
        clearTimer();
        BAB.Utils.showToast("Time expired — submitting your examination automatically.", "warning");
        submitExam();
      }
    }, 1000);
  }

  function renderExamView(container) {
    if (!activeExam) return;
    const esc = BAB.Utils.escapeHtml;
    const q = activeExam.questions[activeExam.currentIndex];
    const selected = activeExam.answers[activeExam.currentIndex];
    const answeredCount = Object.keys(activeExam.answers).length;
    const total = activeExam.questions.length;
    const letters = ["A", "B", "C", "D"];

    container.innerHTML = `
      <div class="quiz-header-bar">
        <div class="flex-row">
          <span class="badge">Formal Examination</span>
          <span class="badge badge-neutral">Question ${activeExam.currentIndex + 1} of ${total}</span>
          <span class="badge badge-neutral">${answeredCount}/${total} Answered</span>
        </div>
        <div id="exam-timer-display" class="exam-timer ${activeExam.remainingSec <= 60 ? "urgent" : ""}" aria-live="off">
          ${BAB.Utils.formatDuration(activeExam.remainingSec)}
        </div>
      </div>

      <div id="exam-quiet-mascot" class="mb-2"></div>

      <div class="quiz-question-card">
        <div class="quiz-question-text">${esc(q.question)}</div>

        <div class="options-list" role="radiogroup" aria-label="Examination answer choices">
          ${q.shuffledOptions
            .map((opt, idx) => {
              const isSelected = selected === idx;
              return `
                <button type="button" class="option-btn ${isSelected ? "selected" : ""}" data-exam-opt="${idx}">
                  <span class="option-letter">${letters[idx]}</span>
                  <span>${esc(opt)}</span>
                </button>
              `;
            })
            .join("")}
        </div>

        <div class="flex-between mt-3">
          <button type="button" id="exam-prev-btn" class="btn btn-secondary" ${activeExam.currentIndex === 0 ? "disabled" : ""}>
            ← Previous
          </button>
          <div class="flex-row">
            ${
              activeExam.currentIndex < total - 1
                ? `<button type="button" id="exam-next-btn" class="btn btn-primary">Next →</button>`
                : ""
            }
            <button type="button" id="exam-submit-btn" class="btn btn-success">Submit Examination</button>
          </div>
        </div>

        <div class="exam-palette" aria-label="Question navigator">
          ${activeExam.questions
            .map((_, idx) => {
              const isAns = activeExam.answers[idx] !== undefined;
              const isCur = idx === activeExam.currentIndex;
              return `<button type="button" class="palette-btn ${isAns ? "answered" : ""} ${isCur ? "current" : ""}" data-jump="${idx}">${idx + 1}</button>`;
            })
            .join("")}
        </div>
      </div>
    `;

    // Quiet, non-distracting mascot in exam mode (never reveals hints or correctness)
    BAB.Mascot.renderWidget(document.getElementById("exam-quiet-mascot"), {
      state: "idle",
      compact: true,
      examMode: true,
      message: "Focus mode active. Review your choices carefully before submitting."
    });

    container.querySelectorAll("[data-exam-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeExam.answers[activeExam.currentIndex] = parseInt(btn.getAttribute("data-exam-opt"), 10);
        renderExamView(container);
      });
    });

    document.getElementById("exam-prev-btn")?.addEventListener("click", () => {
      if (activeExam.currentIndex > 0) {
        activeExam.currentIndex -= 1;
        renderExamView(container);
      }
    });

    document.getElementById("exam-next-btn")?.addEventListener("click", () => {
      if (activeExam.currentIndex < total - 1) {
        activeExam.currentIndex += 1;
        renderExamView(container);
      }
    });

    container.querySelectorAll("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeExam.currentIndex = parseInt(btn.getAttribute("data-jump"), 10);
        renderExamView(container);
      });
    });

    document.getElementById("exam-submit-btn")?.addEventListener("click", () => {
      const unanswered = total - Object.keys(activeExam.answers).length;
      const warn =
        unanswered > 0
          ? `<p class="alert alert-warning">You have <strong>${unanswered}</strong> unanswered question(s). Unanswered items will be marked incorrect.</p>`
          : `<p>All ${total} questions have been answered. Are you ready to submit?</p>`;
      BAB.Utils.openModal({
        title: "Submit Formal Examination?",
        bodyHtml: warn,
        buttons: [
          { label: "Continue Reviewing", className: "btn btn-secondary" },
          {
            label: "Confirm & Submit",
            className: "btn btn-success",
            onClick: () => submitExam()
          }
        ]
      });
    });
  }

  function submitExam() {
    if (!activeExam || activeExam.submitted) return;
    activeExam.submitted = true;
    clearTimer();

    const timeUsedSec = Math.min(
      activeExam.config.durationSec,
      Math.max(1, Math.round((Date.now() - activeExam.startedAt) / 1000))
    );

    const items = activeExam.questions.map((q, idx) => {
      const selectedIdx = activeExam.answers[idx];
      return {
        questionId: q.id,
        topicLabel: q.topicLabel,
        sourceRef: q.sourceRef,
        question: q.question,
        options: q.shuffledOptions,
        correctIndex: q.shuffledCorrectIndex,
        selectedIndex: selectedIdx,
        isCorrect: selectedIdx === q.shuffledCorrectIndex,
        explanation: q.explanation
      };
    });

    const correctCount = items.filter((i) => i.isCorrect).length;
    const total = items.length;
    const percentage = Math.round((correctCount / total) * 100);
    const passed = percentage >= 70;

    const rewardOutcome = BAB.Rewards.completeFormalExam({
      attemptId: activeExam.attemptId,
      passed,
      percentage
    });

    const resultRecord = {
      type: "exam",
      attemptId: activeExam.attemptId,
      completedAt: new Date().toISOString(),
      config: activeExam.config,
      correctCount,
      incorrectCount: total - correctCount,
      total,
      percentage,
      passed,
      timeUsedSec,
      xpEarned: rewardOutcome.xpEarned,
      newlyUnlockedAchievements: rewardOutcome.newlyUnlockedAchievements,
      items
    };

    BAB.Storage.updateActiveUserData((u) => {
      if (!Array.isArray(u.examAttempts)) u.examAttempts = [];
      u.examAttempts.unshift({
        attemptId: resultRecord.attemptId,
        completedAt: resultRecord.completedAt,
        moduleFilter: activeExam.config.moduleFilter,
        correctCount,
        total,
        percentage,
        passed,
        timeUsedSec,
        xpEarned: resultRecord.xpEarned
      });
      u.lastResult = resultRecord;
      return u;
    });

    activeExam = null;
    BAB.Router.navigate("results");
  }

  return {
    renderSetup,
    clearTimer
  };
})();
