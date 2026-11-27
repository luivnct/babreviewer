/* =========================================================
   BABREVIEWER — Personalized Student Dashboard
   ========================================================= */

window.BAB = window.BAB || {};

BAB.Dashboard = (function () {
  function render(container) {
    const user = BAB.Storage.getActiveUserData();
    if (!user) return;
    const esc = BAB.Utils.escapeHtml;

    const allTopics = BAB.Content.getAllTopics();
    const completedSet = new Set(user.reviewerProgress.completedTopics || []);
    const completedCount = completedSet.size;
    const overallPct = Math.round((completedCount / allTopics.length) * 100);

    const m1Done = BAB.Module1Content.topics.filter((t) => completedSet.has(t.id)).length;
    const m2Done = BAB.Module2Content.topics.filter((t) => completedSet.has(t.id)).length;
    const completedModulesCount =
      (m1Done === BAB.Module1Content.topics.length ? 1 : 0) +
      (m2Done === BAB.Module2Content.topics.length ? 1 : 0);

    const levelState = BAB.Rewards.getLevelState(user.levelInfo.totalXp);
    const quizAvg = user.quizAttempts.length
      ? Math.round(user.quizAttempts.reduce((s, a) => s + a.percentage, 0) / user.quizAttempts.length)
      : null;
    const examAvg = user.examAttempts.length
      ? Math.round(user.examAttempts.reduce((s, a) => s + a.percentage, 0) / user.examAttempts.length)
      : null;

    const lastTopic = user.reviewerProgress.lastTopicId
      ? BAB.Content.getTopic(user.reviewerProgress.lastTopicId)
      : null;
    const continueHref = lastTopic ? `#/${lastTopic.moduleId}?topic=${encodeURIComponent(lastTopic.id)}` : "#/module1";
    const continueLabel = lastTopic ? `Continue: ${lastTopic.sourceRef}` : "Start Module 1";

    const isBrandNew =
      completedCount === 0 && user.quizAttempts.length === 0 && user.examAttempts.length === 0;

    const recentAchievements = Object.entries(user.achievements || {})
      .sort((a, b) => new Date(b[1].unlockedAt) - new Date(a[1].unlockedAt))
      .slice(0, 3)
      .map(([id, rec]) => {
        const def = BAB.AchievementsData.find((a) => a.id === id);
        return def ? { ...def, unlockedAt: rec.unlockedAt } : null;
      })
      .filter(Boolean);

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1>Welcome, ${esc(user.profile.fullName)}!</h1>
          <p class="page-subtitle">Level ${levelState.level} (${esc(levelState.title)}) · ${user.levelInfo.totalXp} XP</p>
        </div>
        <div class="flex-row">
          <a href="${continueHref}" class="btn btn-primary">${esc(continueLabel)}</a>
          <a href="#/quiz" class="btn btn-secondary">Practice Quiz</a>
        </div>
      </div>

      <div id="dashboard-mascot-slot" class="mb-2"></div>

      ${
        isBrandNew
          ? `
            <div class="alert alert-info mb-2">
              <strong>Getting Started:</strong> Your progress is currently at 0% because this is a fresh account.
              Open <strong>Module 1</strong> or <strong>Module 2</strong> in the Reviewer to start earning XP, or test yourself with a <strong>Practice Quiz</strong>!
            </div>
          `
          : ""
      }

      <div class="grid grid-4 mb-2">
        <div class="stat-card">
          <span class="stat-label">Total XP &amp; Level</span>
          <span class="stat-value">${user.levelInfo.totalXp} XP</span>
          <span class="stat-note">Level ${levelState.level} · ${esc(levelState.title)}</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Study Streak</span>
          <span class="stat-value">${user.streak.current} day${user.streak.current === 1 ? "" : "s"}</span>
          <span class="stat-note">Longest: ${user.streak.longest} day(s)</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Reviewer Progress</span>
          <span class="stat-value">${overallPct}%</span>
          <span class="stat-note">${completedCount}/${allTopics.length} topics · ${completedModulesCount}/2 modules</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Quiz &amp; Exam Avg</span>
          <span class="stat-value">${quizAvg !== null ? `${quizAvg}%` : "—"}</span>
          <span class="stat-note">Exam avg: ${examAvg !== null ? `${examAvg}% (${user.examAttempts.length})` : "No exams yet"}</span>
        </div>
      </div>

      <div class="grid grid-2 mb-2">
        <div class="card">
          <div class="card-header">
            <h2>Learning Modules</h2>
            <a href="#/reviewer" class="btn btn-ghost btn-sm">Open Reviewer</a>
          </div>
          <div class="mb-2">
            <div class="flex-between mb-1">
              <strong>Module 1: Basic Circuit Analysis</strong>
              <span>${m1Done}/${BAB.Module1Content.topics.length} slides</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${Math.round((m1Done / BAB.Module1Content.topics.length) * 100)}%"></div>
            </div>
          </div>
          <div class="mb-2">
            <div class="flex-between mb-1">
              <strong>Module 2: Soldering &amp; Assembly</strong>
              <span>${m2Done}/${BAB.Module2Content.topics.length} pages</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${Math.round((m2Done / BAB.Module2Content.topics.length) * 100)}%"></div>
            </div>
          </div>
          <div class="flex-row mt-2">
            <a href="#/module1" class="btn btn-secondary btn-sm">Study Module 1</a>
            <a href="#/module2" class="btn btn-secondary btn-sm">Study Module 2</a>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h2>Recent Achievements</h2>
            <a href="#/achievements" class="btn btn-ghost btn-sm">View All</a>
          </div>
          ${
            recentAchievements.length
              ? recentAchievements
                  .map(
                    (a) => `
                      <div class="card-subtle mb-1">
                        <strong>★ ${esc(a.name)}</strong>
                        <div class="stat-note">${esc(a.description)}</div>
                      </div>
                    `
                  )
                  .join("")
              : `<p class="stat-note">No achievements unlocked yet.</p>`
          }
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h2>Recent Assessments</h2>
          <div class="flex-row">
            <a href="#/quiz-history" class="btn btn-ghost btn-sm">Quiz History</a>
            <a href="#/exam-history" class="btn btn-ghost btn-sm">Exam History</a>
          </div>
        </div>
        ${
          user.examAttempts.length || user.quizAttempts.length
            ? `
              <div class="table-wrap">
                <table>
                  <thead>
                    <tr><th>Type</th><th>Score</th><th>XP</th><th>Date</th></tr>
                  </thead>
                  <tbody>
                    ${user.examAttempts.slice(0, 3).map((e) => `
                      <tr>
                        <td><span class="badge">Exam</span> ${e.passed ? "Passed" : "Needs Review"}</td>
                        <td><strong>${e.percentage}%</strong> (${e.correctCount}/${e.total})</td>
                        <td>+${e.xpEarned} XP</td>
                        <td>${esc(BAB.Utils.formatDateTime(e.completedAt))}</td>
                      </tr>
                    `).join("")}
                    ${user.quizAttempts.slice(0, 3).map((q) => `
                      <tr>
                        <td><span class="badge badge-neutral">Practice</span></td>
                        <td><strong>${q.percentage}%</strong> (${q.correctCount}/${q.total})</td>
                        <td>+${q.xpEarned} XP</td>
                        <td>${esc(BAB.Utils.formatDateTime(q.completedAt))}</td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>
            `
            : `<p class="stat-note">You haven't completed any quizzes or examinations yet. Start a Practice Quiz whenever you're ready!</p>`
        }
      </div>
    `;

    BAB.Mascot.renderWidget(document.getElementById("dashboard-mascot-slot"), {
      state: isBrandNew ? "happy" : "idle",
      message: isBrandNew
        ? `Hi ${user.profile.fullName.split(" ")[0]}! I'm Babi, your study buddy. Let's explore Module 1 or Module 2 together!`
        : `Welcome back! You're at ${overallPct}% reviewer completion with ${user.levelInfo.totalXp} XP. Ready to learn?`
    });
  }

  return { render };
})();
