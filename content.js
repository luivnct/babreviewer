/* =========================================================
   BABREVIEWER — Content Access & Search Helpers
   ========================================================= */

window.BAB = window.BAB || {};

BAB.Content = (function () {
  function getModules() {
    return [BAB.Module1Content, BAB.Module2Content];
  }

  function getModule(moduleId) {
    return getModules().find((m) => m.id === moduleId) || null;
  }

  function getAllTopics() {
    return [...BAB.Module1Content.topics, ...BAB.Module2Content.topics];
  }

  function getTopic(topicId) {
    return getAllTopics().find((t) => t.id === topicId) || null;
  }

  function searchTopics(query, moduleId = null) {
    const q = (query || "").trim().toLowerCase();
    const pool = moduleId ? (getModule(moduleId)?.topics || []) : getAllTopics();
    if (!q) return pool;
    return pool.filter((t) => {
      const haystack = [
        t.title,
        t.sourceRef,
        t.definition,
        t.explanation,
        t.recap,
        ...(t.keywords || []),
        ...(t.keyFacts || [])
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  return {
    getModules,
    getModule,
    getAllTopics,
    getTopic,
    searchTopics
  };
})();
