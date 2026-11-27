/* =========================================================
   BABREVIEWER — Achievements Engine & View
   ========================================================= */

window.BAB = window.BAB || {};

BAB.Achievements = (function () {
  function unlock(achievementId) {
    const def = BAB.AchievementsData.find((a) => a.id === achievementId);
    if (!def) return null;
    let unlockedNow = null;

    BAB.Storage.updateActiveUserData((u) => {
      if (!u.achievements) u.achievements = {};
      if (!u.achievements[achievementId]) {
        u.achievements[achievementId] = { unlockedAt: new Date().toISOString() };
        unlockedNow = def;
      }
      return u;
    });

    if (unlockedNow) {
      BAB.Utils.showToast(`Achievement Unlocked: ${unlockedNow.name}!`, "success");
    }
    return unlockedNow;
  }

  function evaluateAll(context = {}) {
    const user = BAB.Storage.getActiveUserData();
    if (!user) return [];
    const newlyUnlocked = [];
    const check = (id, cond) => {
      if (cond) {
        const res = unlock(id);
        if (res) newlyUnlocked.push(res);
      }
    };

    const done = new Set(user.reviewerProgress.completedTopics || []);
    const m1All = BAB.Module1Content.topics.every((t) => done.has(t.id));
    const m2Count = BAB.Module2Content.topics.filter((t) => done.has(t.id)).length;
    const m2All = m2Count === BAB.Module2Content.topics.length;

    const nightSwitchIds = ["m2_p17", "m2_p18", "m2_p19", "m2_p20", "m2_p21"];
    const dcSupplyIds = ["m2_p22", "m2_p23", "m2_p24", "m2_p25", "m2_p26"];

    check("first_topic", done.size >= 1);
    check("first_quiz", context.quizCompleted || (user.quizAttempts || []).length >= 1);
    check("first_exam", context.examCompleted || (user.examAttempts || []).length >= 1);
    check("first_perfect_quiz", context.percentage === 100);
    check("circuit_analyst", m1All);
    check("soldering_learner", m2Count >= 16);
    check("night_switch_specialist", nightSwitchIds.every((id) => done.has(id)));
    check("dc_power_supply_learner", dcSupplyIds.every((id) => done.has(id)));
    check("module_master", m1All && m2All);
    check("streak_3", (user.streak?.current || 0) >= 3);

    return newlyUnlocked;
  }

  function render(container) {
    const user = BAB.Storage.getActiveUserData();
    if (!user) return;
    const esc = BAB.Utils.escapeHtml;
    const unlockedMap = user.achievements || {};
    const unlockedCount = Object.keys(unlockedMap).length;

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1>Achievements &amp; Badges</h1>
          <p class="page-subtitle">Unlocked ${unlockedCount} of ${BAB.AchievementsData.length} badges through real study milestones.</p>
        </div>
      </div>

      <div id="achievements-mascot" class="mb-2"></div>

      <div class="grid grid-2">
        ${BAB.AchievementsData.map((a) => {
          const record = unlockedMap[a.id];
          const isUnlocked = Boolean(record);
          return `
            <div class="achievement-card ${isUnlocked ? "" : "locked"}">
              <div class="achievement-icon" aria-hidden="true">${isUnlocked ? "★" : "🔒"}</div>
              <div>
                <div class="flex-row">
                  <strong>${esc(a.name)}</strong>
                  <span class="badge ${isUnlocked ? "badge-success" : "badge-neutral"}">
                    ${isUnlocked ? "Unlocked" : "Locked"}
                  </span>
                </div>
                <p style="margin:0.25rem 0;">${esc(a.description)}</p>
                <div class="stat-note">
                  ${
                    isUnlocked
                      ? `Unlocked on ${esc(BAB.Utils.formatDateTime(record.unlockedAt))}`
                      : `Requirement: ${esc(a.requirement)}`
                  }
                </div>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;

    BAB.Mascot.renderWidget(document.getElementById("achievements-mascot"), {
      state: unlockedCount > 0 ? "proud" : "encouraging",
      message:
        unlockedCount > 0
          ? `You've unlocked ${unlockedCount} badge${unlockedCount === 1 ? "" : "s"}! Keep studying to collect them all!`
          : "Complete your first reviewer topic or practice quiz to unlock your first badge!"
    });
  }

  return {
    unlock,
    evaluateAll,
    render
  };
})();
