/* =========================================================
   BABREVIEWER — Results & Performance Analysis
   ========================================================= */

window.BAB = window.BAB || {};

BAB.Results = (function () {
  function analyzeTopics(items) {
    const stats = {};
    items.forEach((item) => {
      if (!stats[item.topicLabel]) {
        stats[item.topicLabel] = { total: 0, correct: 0 };
      }
      stats[item.topicLabel].total += 1;
      if (item.isCorrect) stats[item.topicLabel].correct += 1;
    });

    const strengths = [];
    const improvements = [];
    Object.entries(stats).forEach(([topic, s]) => {
      const pct = Math.round((s.correct / s.total) * 100);
      const entry = `${topic} (${s.correct}/${s.total}, ${pct}%)`;
      if (pct >= 75) strengths.push(entry);
      else improvements.push(entry);
    });
    return { strengths, improvements };
  }

  function render(container) {
    const user = BAB.Storage.getActiveUserData();
    if (!user || !user.lastResult) {
      container.innerHTML = `
        <div class="card">
          <h1>No Recent Results</h1>
          <p>Complete a Practice Quiz or Formal Examination to see your detailed performance breakdown.</p>
          <div class="flex-row">
            <a href="#/quiz" class="btn btn-primary">Start Practice Quiz</a>
            <a href="#/examination" class="btn btn-secondary">Take Formal Exam</a>
          </div>
        </div>
      `;
      return;
    }

    const r = user.lastResult;
    const esc = BAB.Utils.escapeHtml;
    const isExam = r.type === "exam";
    const { strengths, improvements } = analyzeTopics(r.items || []);

    let mascotState = "encouraging";
    let mascotMsg = "Every attempt teaches you something new. Review your mistakes below!";
    if (r.percentage === 100) {
      mascotState = "excited";
      mascotMsg = "100%! Flawless score! Babi is cheering for you!";
    } else if (r.percentage >= 80) {
      mascotState = "proud";
      mascotMsg = `Great score (${r.percentage}%)! Your hard work in the reviewer really shows!`;
    } else if (r.percentage >= 70) {
      mascotState = "happy";
      mascotMsg = `Solid effort (${r.percentage}%)! Review a few weak spots to aim even higher.`;
    }

    const mistakesOnly = (r.items || []).filter((i) => !i.isCorrect);

    container.innerHTML = `
      <div class="page-header">
        <div>
          <span class="badge">${isExam ? "Formal Examination Results" : "Practice Quiz Results"}</span>
          <h1 class="mt-1">${r.percentage}% (${r.correctCount} / ${r.total})</h1>
          <p class="page-subtitle">Completed on ${esc(BAB.Utils.formatDateTime(r.completedAt))}</p>
        </div>
        <div class="flex-row">
          <a href="#/${isExam ? "examination" : "quiz"}" class="btn btn-secondary">Retry ${isExam ? "Exam" : "Quiz"}</a>
          <a href="#/dashboard" class="btn btn-primary">Return to Dashboard</a>
        </div>
      </div>

      <div id="results-mascot-slot" class="mb-2"></div>

      <div class="grid grid-4 mb-2">
        <div class="stat-card">
          <span class="stat-label">Score</span>
          <span class="stat-value">${r.percentage}%</span>
          ${isExam ? `<span class="badge ${r.passed ? "badge-success" : "badge-danger"}">${r.passed ? "PASSED (≥70%)" : "NEEDS REVIEW (<70%)"}</span>` : ""}
        </div>
        <div class="stat-card">
          <span class="stat-label">Correct / Incorrect</span>
          <span class="stat-value">${r.correctCount} / ${r.incorrectCount}</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Time Used</span>
          <span class="stat-value">${BAB.Utils.formatDuration(r.timeUsedSec)}</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">XP Earned</span>
          <span class="stat-value">+${r.xpEarned} XP</span>
        </div>
      </div>

      ${
        r.newlyUnlockedAchievements && r.newlyUnlockedAchievements.length
          ? `
            <div class="alert alert-success mb-2">
              <strong>New Achievement(s) Unlocked:</strong>
              ${r.newlyUnlockedAchievements.map((a) => esc(a.name)).join(", ")}
            </div>
          `
          : ""
      }

      <div class="grid grid-2 mb-3">
        <div class="card">
          <h3>Topic Strengths</h3>
          ${
            strengths.length
              ? `<ul>${strengths.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`
              : `<p class="stat-note">Complete more questions per topic to highlight strengths.</p>`
          }
        </div>
        <div class="card">
          <h3>Topics Needing Improvement</h3>
          ${
            improvements.length
              ? `<ul>${improvements.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`
              : `<p class="stat-note">None — you scored 75%+ across every topic in this session!</p>`
          }
        </div>
      </div>

      <div class="card">
        <div class="flex-between mb-2">
          <h2>Answer Review (${(r.items || []).length} Questions)</h2>
          ${
            mistakesOnly.length
              ? `<button type="button" id="toggle-mistakes-btn" class="btn btn-secondary btn-sm">Review Mistakes Only (${mistakesOnly.length})</button>`
              : `<span class="badge badge-success">Zero Mistakes!</span>`
          }
        </div>
        <div id="results-items-list"></div>
      </div>
    `;

    BAB.Mascot.renderWidget(document.getElementById("results-mascot-slot"), {
      state: mascotState,
      message: mascotMsg
    });

    const listEl = document.getElementById("results-items-list");
    let showMistakesOnly = false;

    function renderReviewList() {
      const targetItems = showMistakesOnly ? mistakesOnly : r.items || [];
      listEl.innerHTML = targetItems
        .map((item, idx) => {
          const chosenText =
            item.selectedIndex !== undefined && item.options[item.selectedIndex] !== undefined
              ? item.options[item.selectedIndex]
              : "No answer selected";
          const correctText = item.options[item.correctIndex];
          return `
            <div class="card-subtle mb-2">
              <div class="flex-between mb-1">
                <span class="source-ref-pill">${esc(item.sourceRef)} · ${esc(item.topicLabel)}</span>
                <span class="badge ${item.isCorrect ? "badge-success" : "badge-danger"}">
                  ${item.isCorrect ? "✓ Correct" : "✗ Incorrect"}
                </span>
              </div>
              <p style="font-weight:700;color:var(--text-primary);margin-bottom:0.4rem;">${idx + 1}. ${esc(item.question)}</p>
              <p style="margin-bottom:0.25rem;"><strong>Your answer:</strong> ${esc(chosenText)}</p>
              ${!item.isCorrect ? `<p style="margin-bottom:0.25rem;color:var(--success);"><strong>Correct answer:</strong> ${esc(correctText)}</p>` : ""}
              <p class="stat-note" style="margin:0;"><strong>Explanation:</strong> ${esc(item.explanation)}</p>
            </div>
          `;
        })
        .join("");
    }

    renderReviewList();

    const toggleBtn = document.getElementById("toggle-mistakes-btn");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        showMistakesOnly = !showMistakesOnly;
        toggleBtn.textContent = showMistakesOnly
          ? `Show All Questions (${(r.items || []).length})`
          : `Review Mistakes Only (${mistakesOnly.length})`;
        renderReviewList();
      });
    }
  }

  return { render };
})();
