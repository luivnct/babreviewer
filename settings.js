/* =========================================================
   BABREVIEWER — Settings, Theme, Backup & Reset
   ========================================================= */

window.BAB = window.BAB || {};

BAB.Settings = (function () {
  function render(container) {
    const user = BAB.Storage.getActiveUserData();
    if (!user) return;
    const s = user.settings || { theme: "light", soundEffects: true, mascotAnimations: true };

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1>Settings &amp; Data Backup</h1>
          <p class="page-subtitle">Customize appearance, accessibility, sound, and manage your local JSON backups.</p>
        </div>
      </div>

      <div class="grid grid-2">
        <div class="card">
          <h2>Preferences</h2>
          <div class="form-group mt-2">
            <label class="form-label" for="setting-theme">Color Theme</label>
            <select id="setting-theme" class="form-select">
              <option value="light" ${s.theme === "light" ? "selected" : ""}>Light Mode (Soft Cream)</option>
              <option value="dark" ${s.theme === "dark" ? "selected" : ""}>Dark Mode (Slate)</option>
            </select>
          </div>

          <div class="form-group">
            <label class="flex-row" style="cursor:pointer;">
              <input type="checkbox" id="setting-sound" ${s.soundEffects ? "checked" : ""} />
              <span>Enable gentle quiz sound effects</span>
            </label>
          </div>

          <div class="form-group">
            <label class="flex-row" style="cursor:pointer;">
              <input type="checkbox" id="setting-animations" ${s.mascotAnimations ? "checked" : ""} />
              <span>Enable Babi mascot animations (also respects OS reduced-motion)</span>
            </label>
          </div>
        </div>

        <div class="card">
          <h2>Local Data Backup &amp; Account</h2>
          <p class="page-subtitle mb-2">Export your progress as JSON or restore from a previous backup file.</p>

          <div class="flex-row mb-2">
            <button type="button" id="export-data-btn" class="btn btn-primary">Export JSON Backup</button>
            <label class="btn btn-secondary" for="import-data-input" style="cursor:pointer;">
              Import JSON Backup
              <input type="file" id="import-data-input" accept="application/json,.json" hidden />
            </label>
          </div>

          <hr style="border:none;border-top:1px solid var(--border-color);margin:1.1rem 0;" />

          <div class="flex-row">
            <button type="button" id="reset-progress-btn" class="btn btn-outline-danger">Reset Progress</button>
            <button type="button" id="settings-logout-btn" class="btn btn-secondary">Log Out</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById("setting-theme").addEventListener("change", (e) => {
      BAB.App.applyTheme(e.target.value);
      BAB.Utils.showToast(`Theme switched to ${e.target.value} mode.`, "info");
    });

    document.getElementById("setting-sound").addEventListener("change", (e) => {
      BAB.Storage.updateActiveUserData((u) => {
        u.settings.soundEffects = e.target.checked;
        return u;
      });
      BAB.Utils.showToast("Sound preference saved.", "info");
    });

    document.getElementById("setting-animations").addEventListener("change", (e) => {
      BAB.Storage.updateActiveUserData((u) => {
        u.settings.mascotAnimations = e.target.checked;
        return u;
      });
      BAB.App.applyMotionPreference();
      BAB.Utils.showToast("Mascot animation preference saved.", "info");
    });

    document.getElementById("export-data-btn").addEventListener("click", () => {
      const json = BAB.Storage.exportActiveUserData();
      if (!json) return;
      const blob = new Blob([json], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `babreviewer-backup-${user.profile.username}-${BAB.Utils.getLocalDateKey()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      BAB.Utils.showToast("Backup JSON downloaded!", "success");
    });

    document.getElementById("import-data-input").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          const err = BAB.Storage.validateImportedPayload(parsed);
          if (err) {
            BAB.Utils.showToast(err, "danger");
            return;
          }
          BAB.Utils.openModal({
            title: "Overwrite Current Progress?",
            bodyHtml: `<p>Importing this backup will replace your current reviewer progress, quiz/exam history, XP, and achievements on this account. Continue?</p>`,
            buttons: [
              { label: "Cancel", className: "btn btn-secondary" },
              {
                label: "Confirm Import",
                className: "btn btn-primary",
                onClick: () => {
                  const res = BAB.Storage.importActiveUserData(parsed);
                  if (res.ok) {
                    BAB.App.applyTheme(BAB.Storage.getGlobalTheme());
                    BAB.App.applyMotionPreference();
                    BAB.Utils.showToast("Backup restored successfully!", "success");
                    render(container);
                  } else {
                    BAB.Utils.showToast(res.error, "danger");
                  }
                }
              }
            ]
          });
        } catch {
          BAB.Utils.showToast("Could not parse JSON file.", "danger");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    document.getElementById("reset-progress-btn").addEventListener("click", () => {
      BAB.Utils.openModal({
        title: "Reset All Progress?",
        bodyHtml: `<p class="alert alert-danger">Warning: This will permanently clear your completed topics, bookmarks, quiz/exam history, XP, achievements, and streak for this account.</p>`,
        buttons: [
          { label: "Cancel", className: "btn btn-secondary" },
          {
            label: "Yes, Reset Progress",
            className: "btn btn-danger",
            onClick: () => {
              BAB.Storage.resetActiveUserProgress();
              BAB.Utils.showToast("Account progress has been reset.", "info");
              BAB.Router.navigate("dashboard");
            }
          }
        ]
      });
    });

    document.getElementById("settings-logout-btn").addEventListener("click", () => {
      BAB.Auth.logout();
    });
  }

  return { render };
})();
