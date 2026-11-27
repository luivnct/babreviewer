/* =========================================================
   BABREVIEWER — Original 2D Mascot Companion ("Babi")
   8 Expression States + XP-Unlocked Accessories
   ========================================================= */

window.BAB = window.BAB || {};

BAB.Mascot = (function () {
  const ACCESSORIES = [
    { id: "none", label: "Classic Babi", xpRequired: 0, requirementText: "Unlocked by default" },
    { id: "glasses", label: "Study Glasses", xpRequired: 30, requirementText: "Reach 30 XP" },
    { id: "backpack", label: "Study Backpack", xpRequired: 80, requirementText: "Reach 80 XP" },
    { id: "gradcap", label: "Graduation Cap", xpRequired: 150, requirementText: "Reach 150 XP" },
    { id: "studyoutfit", label: "Lab Study Coat", xpRequired: 250, requirementText: "Reach 250 XP" },
    { id: "celebration", label: "Star Ribbon", xpRequired: 400, requirementText: "Reach 400 XP" }
  ];

  const VALID_STATES = [
    "idle",
    "happy",
    "excited",
    "thinking",
    "confused",
    "encouraging",
    "proud",
    "resting"
  ];

  function getFaceMarkup(state) {
    switch (state) {
      case "happy":
        return `
          <path d="M40 53 Q45 47 50 53" fill="none" stroke="#1E293B" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M70 53 Q75 47 80 53" fill="none" stroke="#1E293B" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M51 64 Q60 73 69 64" fill="none" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
          <ellipse cx="38" cy="60" rx="5" ry="3" fill="#FDA4AF" opacity="0.85"/>
          <ellipse cx="82" cy="60" rx="5" ry="3" fill="#FDA4AF" opacity="0.85"/>
        `;
      case "excited":
        return `
          <g class="mascot-eye">
            <circle cx="45" cy="52" r="5.2" fill="#1E293B"/>
            <circle cx="47" cy="50" r="1.8" fill="#FFFFFF"/>
            <circle cx="75" cy="52" r="5.2" fill="#1E293B"/>
            <circle cx="77" cy="50" r="1.8" fill="#FFFFFF"/>
          </g>
          <path d="M50 63 Q60 75 70 63 Z" fill="#FB7185" stroke="#1E293B" stroke-width="2.4" stroke-linejoin="round"/>
          <ellipse cx="37" cy="60" rx="5.5" ry="3.2" fill="#FDA4AF" opacity="0.9"/>
          <ellipse cx="83" cy="60" rx="5.5" ry="3.2" fill="#FDA4AF" opacity="0.9"/>
          <path d="M22 36 L25 30 L28 36 L34 39 L28 42 L25 48 L22 42 L16 39 Z" fill="#FBBF24"/>
          <path d="M94 34 L96 29 L98 34 L103 36 L98 38 L96 43 L94 38 L89 36 Z" fill="#FBBF24"/>
        `;
      case "thinking":
        return `
          <g class="mascot-eye">
            <circle cx="45" cy="52" r="4.6" fill="#1E293B"/>
            <circle cx="46.5" cy="50" r="1.5" fill="#FFFFFF"/>
            <circle cx="75" cy="50" r="4.6" fill="#1E293B"/>
            <circle cx="76.5" cy="48" r="1.5" fill="#FFFFFF"/>
          </g>
          <path d="M40 44 L50 45" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M70 43 Q75 40 80 43" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M54 65 Q60 64 66 66" fill="none" stroke="#1E293B" stroke-width="2.8" stroke-linecap="round"/>
          <circle cx="95" cy="30" r="3" fill="#93C5FD"/>
          <circle cx="102" cy="22" r="4.5" fill="#93C5FD"/>
        `;
      case "confused":
        return `
          <g class="mascot-eye">
            <circle cx="45" cy="52" r="4.8" fill="#1E293B"/>
            <circle cx="46.5" cy="50.5" r="1.5" fill="#FFFFFF"/>
            <circle cx="75" cy="52" r="4.8" fill="#1E293B"/>
            <circle cx="76.5" cy="50.5" r="1.5" fill="#FFFFFF"/>
          </g>
          <path d="M39 43 Q45 40 50 44" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M70 45 Q75 41 81 44" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M54 66 Q57 63 60 66 Q63 69 66 66" fill="none" stroke="#1E293B" stroke-width="2.6" stroke-linecap="round"/>
          <text x="93" y="34" font-family="sans-serif" font-weight="800" font-size="16" fill="#3B6E9C">?</text>
        `;
      case "encouraging":
        return `
          <g class="mascot-eye">
            <circle cx="45" cy="52" r="4.6" fill="#1E293B"/>
            <circle cx="46.5" cy="50" r="1.6" fill="#FFFFFF"/>
          </g>
          <path d="M70 52 Q75 47 80 52" fill="none" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
          <path d="M52 64 Q60 70 68 64" fill="none" stroke="#1E293B" stroke-width="2.8" stroke-linecap="round"/>
          <ellipse cx="38" cy="60" rx="4.5" ry="2.8" fill="#FDA4AF" opacity="0.8"/>
          <ellipse cx="82" cy="60" rx="4.5" ry="2.8" fill="#FDA4AF" opacity="0.8"/>
        `;
      case "proud":
        return `
          <path d="M40 51 Q45 46 50 51" fill="none" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
          <path d="M70 51 Q75 46 80 51" fill="none" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
          <path d="M52 63 Q60 71 68 63" fill="none" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
          <ellipse cx="38" cy="59" rx="5" ry="3" fill="#FDA4AF" opacity="0.85"/>
          <ellipse cx="82" cy="59" rx="5" ry="3" fill="#FDA4AF" opacity="0.85"/>
          <circle cx="96" cy="30" r="7" fill="#FBBF24" opacity="0.9"/>
          <path d="M96 25 L97.5 28.5 L101 29 L98.5 31.5 L99 35 L96 33 L93 35 L93.5 31.5 L91 29 L94.5 28.5 Z" fill="#FFFFFF"/>
        `;
      case "resting":
        return `
          <path d="M40 54 Q45 58 50 54" fill="none" stroke="#1E293B" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M70 54 Q75 58 80 54" fill="none" stroke="#1E293B" stroke-width="2.8" stroke-linecap="round"/>
          <circle cx="60" cy="66" r="2.6" fill="#1E293B"/>
          <text x="89" y="34" font-family="sans-serif" font-weight="800" font-size="12" fill="#64748B">z</text>
          <text x="97" y="25" font-family="sans-serif" font-weight="800" font-size="14" fill="#64748B">Z</text>
        `;
      case "idle":
      default:
        return `
          <g class="mascot-eye">
            <circle cx="45" cy="52" r="4.6" fill="#1E293B"/>
            <circle cx="46.5" cy="50" r="1.6" fill="#FFFFFF"/>
            <circle cx="75" cy="52" r="4.6" fill="#1E293B"/>
            <circle cx="76.5" cy="50" r="1.6" fill="#FFFFFF"/>
          </g>
          <path d="M53 64 Q60 69 67 64" fill="none" stroke="#1E293B" stroke-width="2.8" stroke-linecap="round"/>
          <ellipse cx="38" cy="60" rx="4.5" ry="2.8" fill="#FDA4AF" opacity="0.75"/>
          <ellipse cx="82" cy="60" rx="4.5" ry="2.8" fill="#FDA4AF" opacity="0.75"/>
        `;
    }
  }

  function getAccessoryMarkup(accessoryId) {
    switch (accessoryId) {
      case "glasses":
        return `
          <g stroke="#1E293B" stroke-width="2.2" fill="rgba(255,255,255,0.28)">
            <circle cx="45" cy="52" r="9.5"/>
            <circle cx="75" cy="52" r="9.5"/>
            <line x1="54.5" y1="52" x2="65.5" y2="52"/>
          </g>
        `;
      case "backpack":
        return `
          <rect x="20" y="74" width="12" height="24" rx="5" fill="#F59E0B" stroke="#1E293B" stroke-width="2"/>
          <rect x="88" y="74" width="12" height="24" rx="5" fill="#F59E0B" stroke="#1E293B" stroke-width="2"/>
        `;
      case "gradcap":
        return `
          <polygon points="60,12 30,22 60,32 90,22" fill="#1E293B"/>
          <rect x="44" y="25" width="32" height="8" rx="3" fill="#334155"/>
          <line x1="84" y1="24" x2="88" y2="38" stroke="#FBBF24" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="88" cy="39" r="2.6" fill="#FBBF24"/>
        `;
      case "studyoutfit":
        return `
          <path d="M34 78 L86 78 L90 105 L30 105 Z" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>
          <line x1="60" y1="78" x2="60" y2="105" stroke="#CBD5E1" stroke-width="2"/>
          <rect x="66" y="85" width="12" height="10" rx="2" fill="#E2E8F0"/>
        `;
      case "celebration":
        return `
          <path d="M60 11 L63.5 18.5 L71.5 19.5 L65.5 25 L67 33 L60 29 L53 33 L54.5 25 L48.5 19.5 L56.5 18.5 Z" fill="#FBBF24" stroke="#B45309" stroke-width="1.6"/>
        `;
      case "none":
      default:
        return "";
    }
  }

  function buildSvg(state = "idle", accessoryId = "none") {
    const safeState = VALID_STATES.includes(state) ? state : "idle";
    const face = getFaceMarkup(safeState);
    const accessory = getAccessoryMarkup(accessoryId);

    return `
      <svg class="mascot-svg" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Babi the study mascot (${safeState})">
        <defs>
          <linearGradient id="babiBodyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#93C5FD"/>
            <stop offset="100%" stop-color="#3B6E9C"/>
          </linearGradient>
        </defs>
        <!-- Soft Ground Shadow -->
        <ellipse cx="60" cy="111" rx="30" ry="5" fill="#94A3B8" opacity="0.28"/>
        <g class="mascot-body-group">
          <!-- Antenna / Spark -->
          <line x1="60" y1="28" x2="60" y2="18" stroke="#3B6E9C" stroke-width="3.2" stroke-linecap="round"/>
          <circle cx="60" cy="15" r="5" fill="#FBBF24" stroke="#3B6E9C" stroke-width="2"/>

          <!-- Rounded Arms -->
          <ellipse cx="26" cy="79" rx="7" ry="11" transform="rotate(18 26 79)" fill="#60A5FA" stroke="#2B547A" stroke-width="2"/>
          <ellipse cx="94" cy="79" rx="7" ry="11" transform="rotate(-18 94 79)" fill="#60A5FA" stroke="#2B547A" stroke-width="2"/>

          <!-- Main Chibi Body -->
          <rect x="28" y="28" width="64" height="76" rx="30" fill="url(#babiBodyGrad)" stroke="#2B547A" stroke-width="2.6"/>

          <!-- Cream Face Screen -->
          <rect x="34" y="37" width="52" height="38" rx="18" fill="#FBF9F5" stroke="#2B547A" stroke-width="2"/>

          <!-- Chest Badge -->
          <circle cx="60" cy="89" r="7" fill="#FBF9F5" opacity="0.9"/>
          <path d="M60 84 L57 89.5 L60.5 89.5 L59 94 L63.5 88 L60 88 Z" fill="#F59E0B"/>

          <!-- Face Expression -->
          ${face}

          <!-- Unlocked Accessory -->
          ${accessory}
        </g>
      </svg>
    `;
  }

  function getSelectedAccessory() {
    const user = BAB.Storage.getActiveUserData();
    return (user && user.mascot && user.mascot.selectedAccessory) || "none";
  }

  function isAnimationEnabled() {
    const user = BAB.Storage.getActiveUserData();
    if (!user || !user.settings) return true;
    return user.settings.mascotAnimations !== false;
  }

  function renderWidget(container, { state = "idle", message = "", compact = false, examMode = false, accessory = null } = {}) {
    if (!container) return;
    const esc = BAB.Utils.escapeHtml;
    const acc = accessory || getSelectedAccessory();
    const animated = !examMode && isAnimationEnabled();

    container.innerHTML = `
      <div class="mascot-widget ${compact ? "mascot-compact" : ""} ${animated ? "mascot-animated" : ""} mascot-state-${esc(state)}">
        <div class="mascot-stage">
          ${buildSvg(state, acc)}
        </div>
        <div class="mascot-bubble">
          <div class="mascot-name-tag">Babi · ${examMode ? "Exam Companion" : "Study Buddy"}</div>
          <div>${esc(message)}</div>
        </div>
      </div>
    `;
  }

  function syncUnlockedAccessories(totalXp) {
    const newlyUnlocked = [];
    BAB.Storage.updateActiveUserData((u) => {
      if (!u.mascot) u.mascot = { selectedAccessory: "none", unlockedAccessories: ["none"] };
      const set = new Set(u.mascot.unlockedAccessories || ["none"]);
      ACCESSORIES.forEach((acc) => {
        if (totalXp >= acc.xpRequired && !set.has(acc.id)) {
          set.add(acc.id);
          newlyUnlocked.push(acc);
        }
      });
      u.mascot.unlockedAccessories = Array.from(set);
      return u;
    });
    return newlyUnlocked;
  }

  function selectAccessory(accessoryId) {
    BAB.Storage.updateActiveUserData((u) => {
      if (!u.mascot) return u;
      if ((u.mascot.unlockedAccessories || []).includes(accessoryId)) {
        u.mascot.selectedAccessory = accessoryId;
        BAB.Utils.showToast("Babi's accessory updated!", "success");
      }
      return u;
    });
  }

  function celebrateModuleModal(moduleTitle, bonusXp) {
    const esc = BAB.Utils.escapeHtml;
    BAB.Utils.openModal({
      title: "Module Completed!",
      bodyHtml: `
        <div style="text-align:center;">
          <div style="display:inline-block;">${buildSvg("proud", getSelectedAccessory())}</div>
          <h3 class="mt-1">${esc(moduleTitle)}</h3>
          <p>Amazing dedication! You finished every single slide/page in this module.</p>
          <div class="xp-pop">+${bonusXp} XP Module Bonus</div>
        </div>
      `,
      buttons: [{ label: "Awesome!", className: "btn btn-primary" }]
    });
  }

  return {
    ACCESSORIES,
    VALID_STATES,
    buildSvg,
    renderWidget,
    syncUnlockedAccessories,
    selectAccessory,
    celebrateModuleModal
  };
})();
