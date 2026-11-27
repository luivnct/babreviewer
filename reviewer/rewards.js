/* =========================================================
   BABREVIEWER — XP, Levels, Anti-Farming & Study Streaks
   ========================================================= */

window.BAB = window.BAB || {};

BAB.Rewards = (function () {
  const LEVELS = [
    { level: 1, minXp: 0, title: "Circuit Novice" },
    { level: 2, minXp: 50, title: "Apprentice Learner" },
    { level: 3, minXp: 120, title: "Lab Technician" },
    { level: 4, minXp: 220, title: "Circuit Analyst" },
    { level: 5, minXp: 350, title: "Soldering Specialist" },
    { level: 6, minXp: 500, title: "Master Engineer" }
  ];

  function getLevelState(totalXp) {
    let current = LEVELS[0];
    let next = LEVELS[1] || null;
    for (let i = 0; i < LEVELS.length; i++) {
      if (totalXp >= LEVELS[i].minXp) {
        current = LEVELS[i];
        next = LEVELS[i + 1] || null;
      }
    }
    if (!next) {
      return {
        level: current.level,
        title: current.title,
        nextLevelXp: null,
        xpIntoLevel: 0,
        xpForNextSpan: 1,
        progressPct: 100
      };
    }
    const xpIntoLevel = totalXp - current.minXp;
    const xpForNextSpan = next.minXp - current.minXp;
    const progressPct = Math.min(100, Math.round((xpIntoLevel / xpForNextSpan) * 100));
    return {
      level: current.level,
      title: current.title,
      nextLevelXp: next.minXp,
      xpIntoLevel,
      xpForNextSpan,
      progressPct
    };
  }

  function recordStudyActivity() {
    const today = BAB.Utils.getLocalDateKey();
    const yesterdayDate = new Date();
    yesterdayDate.setDate(yesterdayDate.getDate() - 1);
    const yesterday = BAB.Utils.getLocalDateKey(yesterdayDate);

    BAB.Storage.updateActiveUserData((u) => {
      if (!u.streak) u.streak = { current: 0, longest: 0, lastActiveDate: null };
      if (u.streak.lastActiveDate === today) {
        return u; // Already counted today
      }
      if (u.streak.lastActiveDate === yesterday) {
        u.streak.current += 1;
      } else {
        u.streak.current = 1;
      }
      u.streak.longest = Math.max(u.streak.longest || 0, u.streak.current);
      u.streak.lastActiveDate = today;
      return u;
    });

    const updated = BAB.Storage.getActiveUserData();
    if (updated && updated.streak && updated.streak.current >= 3 && BAB.Achievements) {
      BAB.Achievements.unlock("streak_3");
    }
  }

  function awardXp({ amount, reason, sourceKey }) {
    if (!amount || amount <= 0) return { awarded: 0, leveledUp: false };
    let awarded = 0;
    let prevLevel = 1;
    let newLevel = 1;

    BAB.Storage.updateActiveUserData((u) => {
      if (!Array.isArray(u.xpTransactions)) u.xpTransactions = [];
      if (!u.levelInfo) u.levelInfo = { totalXp: 0, level: 1 };
      if (sourceKey && u.xpTransactions.some((t) => t.sourceKey === sourceKey)) {
        return u; // Anti-farming: duplicate sourceKey blocked
      }
      prevLevel = u.levelInfo.level || 1;
      u.levelInfo.totalXp += amount;
      const lvlState = getLevelState(u.levelInfo.totalXp);
      u.levelInfo.level = lvlState.level;
      newLevel = lvlState.level;
      u.xpTransactions.unshift({
        id: BAB.Utils.uid("xp"),
        amount,
        reason,
        sourceKey: sourceKey || null,
        createdAt: new Date().toISOString()
      });
      awarded = amount;
      return u;
    });

    if (awarded > 0) {
      const user = BAB.Storage.getActiveUserData();
      if (BAB.Mascot && user) {
        BAB.Mascot.syncUnlockedAccessories(user.levelInfo.totalXp);
      }
      if (newLevel > prevLevel) {
        BAB.Utils.showToast(`Level Up! You reached Level ${newLevel}!`, "success");
      }
    }

    return { awarded, leveledUp: newLevel > prevLevel, newLevel };
  }

  function completeTopic(topicId, moduleId) {
    const user = BAB.Storage.getActiveUserData();
    if (!user) return { alreadyCompleted: true, xpEarned: 0, moduleCompletedBonus: 0 };

    if (user.reviewerProgress.completedTopics.includes(topicId)) {
      return { alreadyCompleted: true, xpEarned: 0, moduleCompletedBonus: 0 };
    }

    BAB.Storage.updateActiveUserData((u) => {
      if (!u.reviewerProgress.completedTopics.includes(topicId)) {
        u.reviewerProgress.completedTopics.push(topicId);
      }
      return u;
    });

    recordStudyActivity();
    const xpRes = awardXp({
      amount: 10,
      reason: `Completed reviewer topic (${topicId})`,
      sourceKey: `topic_${topicId}`
    });

    let moduleBonus = 0;
    const mod = BAB.Content.getModule(moduleId);
    const afterUser = BAB.Storage.getActiveUserData();
    if (mod && afterUser) {
      const doneSet = new Set(afterUser.reviewerProgress.completedTopics);
      const allDone = mod.topics.every((t) => doneSet.has(t.id));
      if (allDone) {
        const modXp = awardXp({
          amount: 50,
          reason: `Completed entire ${mod.shortTitle}`,
          sourceKey: `module_complete_${moduleId}`
        });
        moduleBonus = modXp.awarded;
      }
    }

    if (BAB.Achievements) {
      BAB.Achievements.evaluateAll();
    }

    return {
      alreadyCompleted: false,
      xpEarned: xpRes.awarded + moduleBonus,
      moduleCompletedBonus: moduleBonus
    };
  }

  function completePracticeQuiz({ attemptId, percentage }) {
    recordStudyActivity();
    const today = BAB.Utils.getLocalDateKey();
    const user = BAB.Storage.getActiveUserData();
    const todayQuizXpCount = (user?.xpTransactions || []).filter(
      (t) => t.sourceKey && t.sourceKey.startsWith(`quiz_xp_${today}_`)
    ).length;

    let xpEarned = 0;
    // Anti-farming: up to 3 practice quiz XP rewards per calendar day
    if (todayQuizXpCount < 3) {
      const res = awardXp({
        amount: 5,
        reason: `Completed practice quiz (${percentage}%)`,
        sourceKey: `quiz_xp_${today}_${attemptId}`
      });
      xpEarned = res.awarded;
    }

    const newlyUnlockedAchievements = BAB.Achievements
      ? BAB.Achievements.evaluateAll({ quizCompleted: true, percentage })
      : [];

    return { xpEarned, newlyUnlockedAchievements };
  }

  function completeFormalExam({ attemptId, passed, percentage }) {
    recordStudyActivity();
    let totalEarned = 0;

    if (passed) {
      const base = awardXp({
        amount: 30,
        reason: `Passed formal examination (${percentage}%)`,
        sourceKey: `exam_pass_${attemptId}`
      });
      totalEarned += base.awarded;

      if (percentage === 100) {
        const bonus = awardXp({
          amount: 20,
          reason: "100% Examination Mastery Bonus",
          sourceKey: `exam_100_${attemptId}`
        });
        totalEarned += bonus.awarded;
      } else if (percentage >= 90) {
        const bonus = awardXp({
          amount: 10,
          reason: "90–99% Examination Excellence Bonus",
          sourceKey: `exam_90_${attemptId}`
        });
        totalEarned += bonus.awarded;
      }
    }

    const newlyUnlockedAchievements = BAB.Achievements
      ? BAB.Achievements.evaluateAll({ examCompleted: true, percentage })
      : [];

    return { xpEarned: totalEarned, newlyUnlockedAchievements };
  }

  return {
    LEVELS,
    getLevelState,
    recordStudyActivity,
    awardXp,
    completeTopic,
    completePracticeQuiz,
    completeFormalExam
  };
})();
