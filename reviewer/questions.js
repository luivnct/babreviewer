/* =========================================================
   BABREVIEWER — Question Selection & Randomization
   ========================================================= */

window.BAB = window.BAB || {};

BAB.Questions = (function () {
  function getTopicsForFilter() {
    const map = new Map();
    BAB.QuestionBank.forEach((q) => {
      if (!map.has(q.topicLabel)) {
        map.set(q.topicLabel, { topicLabel: q.topicLabel, moduleId: q.moduleId });
      }
    });
    return Array.from(map.values());
  }

  /**
   * Shuffles option order while preserving the exact correct answer index.
   */
  function prepareQuestion(q) {
    const indexed = q.options.map((text, idx) => ({
      text,
      isCorrect: idx === q.correctIndex
    }));
    const shuffled = BAB.Utils.shuffleArray(indexed);
    return {
      ...q,
      shuffledOptions: shuffled.map((o) => o.text),
      shuffledCorrectIndex: shuffled.findIndex((o) => o.isCorrect)
    };
  }

  function buildSet({ moduleFilter = "all", topicFilter = "all", count = 10 } = {}) {
    let pool = BAB.QuestionBank.slice();
    if (moduleFilter !== "all") {
      pool = pool.filter((q) => q.moduleId === moduleFilter);
    }
    if (topicFilter !== "all") {
      pool = pool.filter((q) => q.topicLabel === topicFilter);
    }
    const randomized = BAB.Utils.shuffleArray(pool);
    const limit = Math.min(count, randomized.length);
    return randomized.slice(0, limit).map(prepareQuestion);
  }

  return {
    getTopicsForFilter,
    prepareQuestion,
    buildSet
  };
})();
