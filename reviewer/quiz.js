/* =========================================================
   BABREVIEWER — Practice Quiz Mode
   ========================================================= */

window.BAB = window.BAB || {};

BAB.Quiz = (function () {
  let state = null;

  function renderSetup(container, params = {}) {
    const esc = BAB.Utils.escapeHtml;
    const topics = BAB.Questions.getTopicsForFilter();
    const defaultModule = params.module || "all";

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1>Practice Quiz</h1>
          <p class="page-subtitle">Learn at your own pace with instant feedback, explanations, and Babi's encouragement.</p>
        </div>
        <a href="#/quiz-history" class="btn btn-secondary">Quiz History</a>
      </div>

      <div id="quiz-setup-mascot" class="mb-2"></div>

      <div class="card" style="max-width:640px;">
        <h2>Configure Your Practice Session</h2>
        <form id="quiz-setup-form" class="mt-2">
          <div class="form-group">
            <label class="form-label" for="quiz-module-select">Module</label>
            <select id="quiz-module-select" class="form-select">
              <option value="all" ${defaultModule === "all" ? "selected" : ""}>Mixed (Both Modules)</option>
              <option value="module1" ${defaultModule === "module1" ? "selected" : ""}>Module 1 — Basic Circuit Analysis</option>
              <option value="module2" ${defaultModule === "module2" ? "selected" : ""}>Module 2 — Soldering, Desoldering &amp; Assembly</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="quiz-topic-select">Topic Filter</label>
            <select id="quiz-topic-select" class="form-select">
              <option value="all">All Topics in Selected Module</option>
              ${topics
                .map(
                  (t) =>
                    `<option value="${esc(t.topicLabel)}" data-mod="${esc(t.moduleId)}">${esc(t.topicLabel)} (${t.moduleId === "module1" ? "Mod 1" : "Mod 2"})</option>`
                )
                .join("")}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="quiz-count-select">Number of Questions</label>
            <select id="quiz-count-select" class="form-select">
              <option value="5">5 Questions (Quick Practice)</option>
              <option value="10" selected>10 Questions (Standard)</option>
              <option value="15">15 Questions (Deep Practice)</option>
              <option value="20">20 Questions (Extended)</option>
            </select>
          </div>

          <button type="submit" class="btn btn-primary btn-lg">Start Practice Quiz</button>
        </form>
      </div>
    `;

    BAB.Mascot.renderWidget(document.getElementById("quiz-setup-mascot"), {
      state: "idle",
      message: "Welcome to Practice Mode! Pick a module or topic and let's review together. You've got this!"
    });

    const modSel = document.getElementById("quiz-module-select");
    const topSel = document.getElementById("quiz-topic-select");
    function syncTopicOptions() {
      const m = modSel.value;
      Array.from(topSel.options).forEach((opt) => {
        if (opt.value === "all") return;
        const optMod = opt.getAttribute("data-mod");
        opt.hidden = m !== "all" && optMod !== m;
      });
      if (topSel.selectedOptions[0]?.hidden) topSel.value = "all";
    }
    modSel.addEventListener("change", syncTopicOptions);
    syncTopicOptions();

    document.getElementById("quiz-setup-form").addEventListener("submit", (e) => {
      e.preventDefault();
      startQuiz({
        moduleFilter: modSel.value,
        topicFilter: topSel.value,
        count: parseInt(document.getElementById("quiz-count-select").value, 10)
      }, container);
    });
  }

  function startQuiz(config, container) {
    const questions = BAB.Questions.buildSet(config);
    if (!questions.length) {
      BAB.Utils.showToast("No questions matched that filter.", "warning");
      return;
    }
    state = {
      attemptId: BAB.Utils.uid("quiz"),
      config,
      questions,
      currentIndex: 0,
      answers: {}, // index -> selectedOptionIndex
      startedAt: Date.now()
    };
    renderQuestion(container, "thinking", "Take your time and read carefully!");
  }

  function renderQuestion(container, mascotState = "thinking", mascotMsg = "Think carefully — you've got this!") {
    const esc = BAB.Utils.escapeHtml;
    const q = state.questions[state.currentIndex];
    const selected = state.answers[state.currentIndex];
    const hasAnswered = selected !== undefined;
    const isCorrect = hasAnswered && selected === q.shuffledCorrectIndex;
    const letters = ["A", "B", "C", "D"];
    const pct = Math.round(((state.currentIndex + (hasAnswered ? 1 : 0)) / state.questions.length) * 100);

    container.innerHTML = `
      <div class="quiz-header-bar">
        <div>
          <span class="badge">Practice Quiz</span>
          <span class="badge badge-neutral">Question ${state.currentIndex + 1} of ${state.questions.length}</span>
        </div>
        <button type="button" id="quit-quiz-btn" class="btn btn-ghost btn-sm">Exit Practice</button>
      </div>

      <div class="progress-track mb-2">
        <div class="progress-fill" style="width:${pct}%"></div>
      </div>

      <div id="quiz-mascot-slot" class="mb-2"></div>

      <div class="quiz-question-card">
        <span class="source-ref-pill">${esc(q.sourceRef)} · ${esc(q.topicLabel)}</span>
        <div class="quiz-question-text">${esc(q.question)}</div>

        <div class="options-list" role="radiogroup" aria-label="Answer choices">
          ${q.shuffledOptions
            .map((opt, idx) => {
              let cls = "option-btn";
              let statusText = "";
              if (hasAnswered) {
                if (idx === q.shuffledCorrectIndex) {
                  cls += " correct";
                  statusText = "✓ Correct";
                } else if (idx === selected) {
                  cls += " incorrect";
                  statusText = "✗ Your Choice";
                }
              }
              return `
                <button
                  type="button"
                  class="${cls}"
                  data-opt-idx="${idx}"
                  ${hasAnswered ? "disabled" : ""}
                >
                  <span class="option-letter">${letters[idx]}</span>
                  <span>${esc(opt)}</span>
                  ${statusText ? `<span class="option-status-icon">${statusText}</span>` : ""}
                </button>
              `;
            })
            .join("")}
        </div>

        ${
          hasAnswered
            ? `
              <div class="callout ${isCorrect ? "callout-example" : "callout-safety"} mt-2">
                <div class="callout-label">${isCorrect ? "✓ CORRECT ANSWER" : "✗ NOT QUITE — LET'S REVIEW"}</div>
                <div>${esc(q.explanation)}</div>
              </div>
              <div class="flex-between mt-2">
                <span class="stat-note">Reference: ${esc(q.sourceRef)}</span>
                <button type="button" id="quiz-next-btn" class="btn btn-primary">
                  ${state.currentIndex < state.questions.length - 1 ? "Next Question →" : "Finish & View Results"}
                </button>
              </div>
            `
            : ""
        }
      </div>
    `;

    BAB.Mascot.renderWidget(document.getElementById("quiz-mascot-slot"), {
      state: mascotState,
      compact: true,
      message: mascotMsg
    });

    document.getElementById("quit-quiz-btn")?.addEventListener("click", () => {
      state = null;
      renderSetup(container);
    });

    if (!hasAnswered) {
      container.querySelectorAll("[data-opt-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const chosen = parseInt(btn.getAttribute("data-opt-idx"), 10);
          state.answers[state.currentIndex] = chosen;
          const correct = chosen === q.shuffledCorrectIndex;
          const user = BAB.Storage.getActiveUserData();
          BAB.Utils.playSoundEffect(correct ? "correct" : "wrong", user?.settings?.soundEffects !== false);

          const goodMsgs = [
            "Nice work! You nailed it!",
            "Awesome job! Keep going!",
            "Spot on! Your studying is paying off!"
          ];
          const encourageMsgs = [
            "Let's learn from that mistake! Check the explanation below.",
            "Good try! Read the source note below to lock it in.",
            "Almost! Reviewing explanations makes you stronger."
          ];
          const nextMascotState = correct ? "excited" : "encouraging";
          const nextMsg = correct
            ? goodMsgs[Math.floor(Math.random() * goodMsgs.length)]
            : encourageMsgs[Math.floor(Math.random() * encourageMsgs.length)];

          renderQuestion(container, nextMascotState, nextMsg);
        });
      });
    } else {
      document.getElementById("quiz-next-btn")?.addEventListener("click", (e) => {
        if (state.currentIndex < state.questions.length - 1) {
          state.currentIndex += 1;
          renderQuestion(container, "thinking", "Take your time on this one!");
        } else {
          e.currentTarget.disabled = true;
          finishQuiz();
        }
      });
    }
  }

  function finishQuiz() {
    if (!state) return;
    try {
      const currentState = state;
      const timeUsedSec = Math.round((Date.now() - currentState.startedAt) / 1000);
      const items = currentState.questions.map((q, idx) => {
        const selectedIdx = currentState.answers[idx];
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

      const rewardOutcome = BAB.Rewards.completePracticeQuiz({
        attemptId: currentState.attemptId,
        moduleFilter: currentState.config.moduleFilter,
        topicFilter: currentState.config.topicFilter,
        correctCount,
        total,
        percentage
      });

      const resultRecord = {
        type: "quiz",
        attemptId: currentState.attemptId,
        completedAt: new Date().toISOString(),
        config: currentState.config,
        correctCount,
        incorrectCount: total - correctCount,
        total,
        percentage,
        timeUsedSec,
        xpEarned: rewardOutcome.xpEarned,
        newlyUnlockedAchievements: rewardOutcome.newlyUnlockedAchievements,
        items
      };

      BAB.Storage.updateActiveUserData((u) => {
        if (!Array.isArray(u.quizAttempts)) u.quizAttempts = [];
        u.quizAttempts.unshift({
          attemptId: resultRecord.attemptId,
          completedAt: resultRecord.completedAt,
          moduleFilter: currentState.config.moduleFilter,
          topicFilter: currentState.config.topicFilter,
          correctCount,
          total,
          percentage,
          xpEarned: resultRecord.xpEarned
        });
        u.lastResult = resultRecord;
        return u;
      });

      state = null;
      BAB.Router.navigate("results");
    } catch (err) {
      console.error("finishQuiz error:", err);
      BAB.Utils.showToast("Could not finish quiz: " + (err.message || err), "danger");
    }
  }

  return {
    renderSetup
  };
})();
