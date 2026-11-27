/* =========================================================
   BABREVIEWER — Versioned LocalStorage Architecture
   ========================================================= */

window.BAB = window.BAB || {};

BAB.Storage = (function () {
  const STORAGE_KEY = "BABREVIEWER_DB_V1";
  const SCHEMA_VERSION = 1;

  function createEmptyDB() {
    return {
      schemaVersion: SCHEMA_VERSION,
      accounts: {}, // userId -> { userId, username, fullName, passwordHash, salt, iterations, createdAt }
      session: null, // { userId, loggedInAt }
      globalSettings: {
        theme: "light"
      },
      userData: {} // userId -> isolated user state
    };
  }

  function createDefaultUserData(account) {
    return {
      profile: {
        userId: account.userId,
        username: account.username,
        fullName: account.fullName,
        createdAt: account.createdAt
      },
      reviewerProgress: {
        completedTopics: [], // array of topicIds
        lastTopicId: null,
        lastModuleId: "module1"
      },
      bookmarks: [], // array of topicIds
      quizAttempts: [],
      examAttempts: [],
      xpTransactions: [],
      levelInfo: {
        totalXp: 0,
        level: 1
      },
      achievements: {}, // achievementId -> { unlockedAt }
      streak: {
        current: 0,
        longest: 0,
        lastActiveDate: null
      },
      settings: {
        theme: "light",
        soundEffects: true,
        mascotAnimations: true
      },
      mascot: {
        selectedAccessory: "none",
        unlockedAccessories: ["none"]
      },
      lastResult: null
    };
  }

  function migrateIfNeeded(db) {
    if (!db || typeof db !== "object") return createEmptyDB();
    if (!db.schemaVersion) db.schemaVersion = SCHEMA_VERSION;
    if (!db.accounts || typeof db.accounts !== "object") db.accounts = {};
    if (!db.userData || typeof db.userData !== "object") db.userData = {};
    if (!db.globalSettings || typeof db.globalSettings !== "object") {
      db.globalSettings = { theme: "light" };
    }
    return db;
  }

  function loadDB() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createEmptyDB();
      const parsed = JSON.parse(raw);
      return migrateIfNeeded(parsed);
    } catch {
      return createEmptyDB();
    }
  }

  function saveDB(db) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
      return true;
    } catch {
      return false;
    }
  }

  function getActiveUserId() {
    const db = loadDB();
    if (!db.session || !db.session.userId) return null;
    if (!db.accounts[db.session.userId]) return null;
    return db.session.userId;
  }

  function getActiveUserData() {
    const db = loadDB();
    const userId = getActiveUserId();
    if (!userId) return null;
    if (!db.userData[userId]) {
      db.userData[userId] = createDefaultUserData(db.accounts[userId]);
      saveDB(db);
    }
    return db.userData[userId];
  }

  function updateActiveUserData(mutator) {
    const db = loadDB();
    const userId = db.session && db.session.userId;
    if (!userId || !db.accounts[userId]) return null;
    if (!db.userData[userId]) {
      db.userData[userId] = createDefaultUserData(db.accounts[userId]);
    }
    const updated = mutator(db.userData[userId]) || db.userData[userId];
    db.userData[userId] = updated;
    saveDB(db);
    return updated;
  }

  function getGlobalTheme() {
    const db = loadDB();
    const userId = getActiveUserId();
    if (userId && db.userData[userId] && db.userData[userId].settings) {
      return db.userData[userId].settings.theme || "light";
    }
    return (db.globalSettings && db.globalSettings.theme) || "light";
  }

  function setGlobalTheme(theme) {
    const db = loadDB();
    db.globalSettings.theme = theme;
    const userId = getActiveUserId();
    if (userId && db.userData[userId]) {
      db.userData[userId].settings.theme = theme;
    }
    saveDB(db);
  }

  function exportActiveUserData() {
    const data = getActiveUserData();
    if (!data) return null;
    return JSON.stringify(
      {
        app: "BABREVIEWER",
        schemaVersion: SCHEMA_VERSION,
        exportedAt: new Date().toISOString(),
        data
      },
      null,
      2
    );
  }

  function validateImportedPayload(payload) {
    if (!payload || typeof payload !== "object") return "Invalid JSON structure.";
    if (payload.app !== "BABREVIEWER" || !payload.data) {
      return "File does not appear to be a valid BABREVIEWER backup.";
    }
    const d = payload.data;
    if (!d.reviewerProgress || !Array.isArray(d.quizAttempts) || !Array.isArray(d.examAttempts)) {
      return "Backup file is missing required progress fields.";
    }
    return null;
  }

  function importActiveUserData(payload) {
    const err = validateImportedPayload(payload);
    if (err) return { ok: false, error: err };

    const activeId = getActiveUserId();
    if (!activeId) return { ok: false, error: "No active user session." };

    updateActiveUserData((current) => {
      const incoming = payload.data;
      return {
        ...current,
        reviewerProgress: incoming.reviewerProgress || current.reviewerProgress,
        bookmarks: Array.isArray(incoming.bookmarks) ? incoming.bookmarks : current.bookmarks,
        quizAttempts: Array.isArray(incoming.quizAttempts) ? incoming.quizAttempts : [],
        examAttempts: Array.isArray(incoming.examAttempts) ? incoming.examAttempts : [],
        xpTransactions: Array.isArray(incoming.xpTransactions) ? incoming.xpTransactions : [],
        levelInfo: incoming.levelInfo || { totalXp: 0, level: 1 },
        achievements: incoming.achievements || {},
        streak: incoming.streak || current.streak,
        settings: incoming.settings || current.settings,
        mascot: incoming.mascot || current.mascot,
        lastResult: incoming.lastResult || null
      };
    });

    return { ok: true };
  }

  function resetActiveUserProgress() {
    const db = loadDB();
    const userId = getActiveUserId();
    if (!userId || !db.accounts[userId]) return false;
    const existingSettings = db.userData[userId] ? db.userData[userId].settings : { theme: "light", soundEffects: true, mascotAnimations: true };
    const fresh = createDefaultUserData(db.accounts[userId]);
    fresh.settings = existingSettings;
    db.userData[userId] = fresh;
    saveDB(db);
    return true;
  }

  return {
    STORAGE_KEY,
    SCHEMA_VERSION,
    createDefaultUserData,
    loadDB,
    saveDB,
    getActiveUserId,
    getActiveUserData,
    updateActiveUserData,
    getGlobalTheme,
    setGlobalTheme,
    exportActiveUserData,
    validateImportedPayload,
    importActiveUserData,
    resetActiveUserProgress
  };
})();
