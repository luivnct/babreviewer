/* =========================================================
   BABREVIEWER — Progress, Quiz History & Exam History
   ========================================================= */

window.BAB = window.BAB || {};

BAB.Progress = (function () {
  function renderProgress(container) {
    const user = BAB.Storage.getActiveUserData();
    if (!user) return;
    const esc = BAB.Utils.escapeHtml;
    const allTopics = BAB.Content.getAllTopics();
    const doneSet = new Set(user.reviewerProgress.completedTopics || []);
    const levelState = BAB.Rewards.getLevelState(user.levelInfo.totalXp);

    const m1Done = BAB.Module1Content.topics.filter((t) => doneSet.has(t.id)).length;
    const m2Done = BAB.Module2Content.topics.filter((t) => doneSet.has(t.id)).length;

    const quizAvg = user.quizAttempts.length
      ? Math.round(user.quizAttempts.reduce((s, a) => s + a.percentage, 0) / user.quizAttempts.length)
      : null;
    const examAvg = user.examAttempts.length
      ? Math.round(user.examAttempts.reduce((s, a) => s + a.percentage, 0) / user.examAttempts.length)
      : null;

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1>Learning Progress &amp; Analytics</h1>
          <p class="page-subtitle">Real-time summary of your reviewer completion, XP transactions, and study streak.</p>
        </div>
        <div class="flex-row">
          <a href="#/quiz-history" class="btn btn-secondary btn-sm">Quiz History</a>
          <a href="#/exam-history" class="btn btn-secondary btn-sm">Exam History</a>
        </div>
      </div>

      <div class="grid grid-3 mb-2">
        <div class="stat-card">
          <span class="stat-label">Overall Reviewer</span>
          <span class="stat-value">${doneSet.size} / ${allTopics.length}</span>
          <span class="stat-note">${Math.round((doneSet.size / allTopics.length) * 100)}% completed</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Average Practice Score</span>
          <span class="stat-value">${quizAvg !== null ? `${quizAvg}%` : "—"}</span>
          <span class="stat-note">${user.quizAttempts.length} attempt(s)</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Average Exam Score</span>
          <span class="stat-value">${examAvg !== null ? `${examAvg}%` : "—"}</span>
          <span class="stat-note">${user.examAttempts.length} attempt(s)</span>
        </div>
      </div>

      <div class="grid grid-2 mb-2">
        <div class="card">
          <h2>Module Breakdown</h2>
          <p><strong>Module 1 (Basic Circuit Analysis):</strong> ${m1Done} / ${BAB.Module1Content.topics.length} slides</p>
          <div class="progress-track mb-2"><div class="progress-fill" style="width:${Math.round((m1Done / BAB.Module1Content.topics.length) * 100)}%"></div></div>
          <p><strong>Module 2 (Soldering &amp; Assembly):</strong> ${m2Done} / ${BAB.Module2Content.topics.length} pages</p>
          <div class="progress-track"><div class="progress-fill" style="width:${Math.round((m2Done / BAB.Module2Content.topics.length) * 100)}%"></div></div>
        </div>

        <div class="card">
          <h2>Level &amp; Study Streak</h2>
          <p><strong>Level ${levelState.level} — ${esc(levelState.title)}</strong> (${user.levelInfo.totalXp} XP)</p>
          <div class="progress-track mb-2"><div class="progress-fill success" style="width:${levelState.progressPct}%"></div></div>
          <p><strong>Current Streak:</strong> ${user.streak.current} day(s) · <strong>Longest:</strong> ${user.streak.longest} day(s)</p>
          <p class="stat-note" style="margin:0;">How streaks work: Studying on a new local calendar day (completing a topic, quiz, or exam) increases your streak once per day.</p>
        </div>
      </div>

      <div class="card">
        <h2>XP Transaction History</h2>
        ${
          user.xpTransactions.length
            ? `
              <div class="table-wrap">
                <table>
                  <thead><tr><th>Reason</th><th>XP</th><th>Date</th></tr></thead>
                  <tbody>
                    ${user.xpTransactions.slice(0, 25).map((tx) => `
                      <tr>
                        <td>${esc(tx.reason)}</td>
                        <td><span class="xp-pop">+${tx.amount} XP</span></td>
                        <td>${esc(BAB.Utils.formatDateTime(tx.createdAt))}</td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>
            `
            : `<p class="stat-note">No XP transactions recorded yet.</p>`
        }
      </div>
    `;
  }

  function renderQuizHistory(container) {
    const user = BAB.Storage.getActiveUserData();
    if (!user) return;
    const esc = BAB.Utils.escapeHtml;

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1>Practice Quiz History</h1>
          <p class="page-subtitle">All saved practice quiz attempts for ${esc(user.profile.fullName)}.</p>
        </div>
        <a href="#/quiz" class="btn btn-primary">New Practice Quiz</a>
      </div>
      <div class="card">
        ${
          user.quizAttempts.length
            ? `
              <div class="table-wrap">
                <table>
                  <thead><tr><th>Scope</th><th>Topic</th><th>Score</th><th>XP Earned</th><th>Date</th></tr></thead>
                  <tbody>
                    ${user.quizAttempts.map((q) => `
                      <tr>
                        <td>${esc(q.moduleFilter)}</td>
                        <td>${esc(q.topicFilter)}</td>
                        <td><strong>${q.percentage}%</strong> (${q.correctCount}/${q.total})</td>
                        <td>+${q.xpEarned} XP</td>
                        <td>${esc(BAB.Utils.formatDateTime(q.completedAt))}</td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>
            `
            : `<p class="stat-note">No practice quizzes completed yet.</p>`
        }
      </div>
    `;
  }

  function renderExamHistory(container) {
    const user = BAB.Storage.getActiveUserData();
    if (!user) return;
    const esc = BAB.Utils.escapeHtml;

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1>Formal Examination History</h1>
          <p class="page-subtitle">All submitted timed examinations for ${esc(user.profile.fullName)}.</p>
        </div>
        <a href="#/examination" class="btn btn-primary">Take Formal Exam</a>
      </div>
      <div class="card">
        ${
          user.examAttempts.length
            ? `
              <div class="table-wrap">
                <table>
                  <thead><tr><th>Scope</th><th>Score</th><th>Status</th><th>Time Used</th><th>XP Earned</th><th>Date</th></tr></thead>
                  <tbody>
                    ${user.examAttempts.map((e) => `
                      <tr>
                        <td>${esc(e.moduleFilter)}</td>
                        <td><strong>${e.percentage}%</strong> (${e.correctCount}/${e.total})</td>
                        <td><span class="badge ${e.passed ? "badge-success" : "badge-danger"}">${e.passed ? "Passed" : "Failed"}</span></td>
                        <td>${BAB.Utils.formatDuration(e.timeUsedSec)}</td>
                        <td>+${e.xpEarned} XP</td>
                        <td>${esc(BAB.Utils.formatDateTime(e.completedAt))}</td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>
            `
            : `<p class="stat-note">No formal examinations submitted yet.</p>`
        }
      </div>
    `;
  }

  return {
    renderProgress,
    renderQuizHistory,
    renderExamHistory
  };
})();
