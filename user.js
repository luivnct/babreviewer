/* =========================================================
   BABREVIEWER — User Profile & Mascot Customization
   ========================================================= */

window.BAB = window.BAB || {};

BAB.User = (function () {
  function renderProfile(container) {
    const user = BAB.Storage.getActiveUserData();
    if (!user) return;
    const esc = BAB.Utils.escapeHtml;
    const levelState = BAB.Rewards.getLevelState(user.levelInfo.totalXp);
    const unlockedCount = Object.keys(user.achievements || {}).length;
    const totalAchievements = BAB.AchievementsData.length;
    const totalTopics = BAB.Content.getAllTopics().length;
    const completedTopics = (user.reviewerProgress.completedTopics || []).length;

    const accessories = BAB.Mascot.ACCESSORIES;
    const unlockedAcc = new Set((user.mascot && user.mascot.unlockedAccessories) || ["none"]);
    const selectedAcc = (user.mascot && user.mascot.selectedAccessory) || "none";

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1>Student Profile</h1>
          <p class="page-subtitle">Your local account stats, study milestones, and Babi companion customization.</p>
        </div>
        <a href="#/settings" class="btn btn-secondary">Account Settings</a>
      </div>

      <div class="grid grid-2">
        <div class="card">
          <div class="flex-row mb-2">
            <div class="user-avatar-sm" style="width:56px;height:56px;font-size:1.35rem;">
              ${esc(user.profile.fullName.charAt(0).toUpperCase())}
            </div>
            <div>
              <h2 style="margin:0;">${esc(user.profile.fullName)}</h2>
              <div class="page-subtitle">@${esc(user.profile.username)} · Joined ${esc(BAB.Utils.formatDateTime(user.profile.createdAt))}</div>
            </div>
          </div>

          <div class="card-subtle mb-2">
            <div class="flex-between mb-1">
              <strong>Level ${levelState.level} — ${esc(levelState.title)}</strong>
              <span class="badge">${user.levelInfo.totalXp} XP</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${levelState.progressPct}%"></div>
            </div>
            <div class="stat-note mt-1">
              ${levelState.nextLevelXp ? `${levelState.xpIntoLevel} / ${levelState.xpForNextSpan} XP to Level ${levelState.level + 1}` : "Maximum level reached!"}
            </div>
          </div>

          <div class="grid grid-2">
            <div class="stat-card">
              <span class="stat-label">Topics Completed</span>
              <span class="stat-value">${completedTopics} / ${totalTopics}</span>
            </div>
            <div class="stat-card">
              <span class="stat-label">Study Streak</span>
              <span class="stat-value">${user.streak.current} day${user.streak.current === 1 ? "" : "s"}</span>
              <span class="stat-note">Best: ${user.streak.longest} day(s)</span>
            </div>
            <div class="stat-card">
              <span class="stat-label">Quizzes Taken</span>
              <span class="stat-value">${user.quizAttempts.length}</span>
            </div>
            <div class="stat-card">
              <span class="stat-label">Exams Taken</span>
              <span class="stat-value">${user.examAttempts.length}</span>
            </div>
          </div>
          <p class="stat-note mt-2">Achievements unlocked: <strong>${unlockedCount} / ${totalAchievements}</strong> (<a href="#/achievements">View all</a>)</p>
        </div>

        <div class="card">
          <h2>Customize Babi</h2>
          <p class="page-subtitle mb-2">Unlock accessories by earning XP through reviewer topics, quizzes, and exams.</p>
          <div id="profile-mascot-preview" class="mb-2"></div>
          <div class="grid grid-2" id="accessory-grid">
            ${accessories.map((acc) => {
              const isUnlocked = unlockedAcc.has(acc.id);
              const isSelected = selectedAcc === acc.id;
              return `
                <button
                  type="button"
                  class="btn ${isSelected ? "btn-primary" : "btn-secondary"} btn-sm"
                  data-accessory="${esc(acc.id)}"
                  ${isUnlocked ? "" : "disabled"}
                  title="${esc(acc.requirementText)}"
                >
                  ${esc(acc.label)} ${isUnlocked ? (isSelected ? "(Equipped)" : "") : `(${acc.xpRequired} XP)`}
                </button>
              `;
            }).join("")}
          </div>
        </div>
      </div>
    `;

    const previewEl = document.getElementById("profile-mascot-preview");
    BAB.Mascot.renderWidget(previewEl, {
      state: "proud",
      message: `Looking sharp, ${user.profile.fullName.split(" ")[0]}! Keep earning XP to unlock more gear!`
    });

    container.querySelectorAll("[data-accessory]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const accId = btn.getAttribute("data-accessory");
        BAB.Mascot.selectAccessory(accId);
        renderProfile(container);
      });
    });
  }

  return { renderProfile };
})();
