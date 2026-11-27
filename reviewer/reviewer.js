/* =========================================================
   BABREVIEWER — Interactive Reviewer Module
   ========================================================= */

window.BAB = window.BAB || {};

BAB.Reviewer = (function () {
  function renderHub(container) {
    const user = BAB.Storage.getActiveUserData();
    if (!user) return;
    const esc = BAB.Utils.escapeHtml;
    const completedSet = new Set(user.reviewerProgress.completedTopics || []);
    const lastTopicId = user.reviewerProgress.lastTopicId;
    const lastTopic = lastTopicId ? BAB.Content.getTopic(lastTopicId) : null;
    const bookmarkedIds = user.bookmarks || [];

    const modulesHtml = BAB.Content.getModules()
      .map((mod) => {
        const done = mod.topics.filter((t) => completedSet.has(t.id)).length;
        const pct = Math.round((done / mod.topics.length) * 100);
        return `
          <div class="card">
            <div class="flex-between mb-1">
              <span class="badge">${mod.totalUnits} ${esc(mod.unitLabel)}s</span>
              <span class="badge ${pct === 100 ? "badge-success" : "badge-neutral"}">${done}/${mod.topics.length} Completed (${pct}%)</span>
            </div>
            <h2>${esc(mod.title)}</h2>
            <p>${esc(mod.description)}</p>
            <div class="progress-track mb-2">
              <div class="progress-fill ${pct === 100 ? "success" : ""}" style="width:${pct}%"></div>
            </div>
            <div class="flex-row">
              <a href="#/${mod.id}" class="btn btn-primary">Open ${esc(mod.shortTitle)}</a>
              <a href="#/quiz?module=${esc(mod.id)}" class="btn btn-secondary">Practice Quiz</a>
            </div>
          </div>
        `;
      })
      .join("");

    const bookmarksHtml = bookmarkedIds.length
      ? bookmarkedIds
          .map((id) => BAB.Content.getTopic(id))
          .filter(Boolean)
          .map(
            (t) =>
              `<a href="#/${t.moduleId}?topic=${esc(t.id)}" class="keyword-chip">${esc(t.sourceRef)}: ${esc(t.title)}</a>`
          )
          .join("")
      : `<p class="stat-note">No bookmarked topics yet. Click "Bookmark" on any topic to save it here.</p>`;

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1>Study Reviewer</h1>
          <p class="page-subtitle">Choose a module to study organized notes, formulas, procedures, and worked examples.</p>
        </div>
        ${
          lastTopic
            ? `<a href="#/${lastTopic.moduleId}?topic=${esc(lastTopic.id)}" class="btn btn-primary">Resume: ${esc(lastTopic.sourceRef)}</a>`
            : ""
        }
      </div>

      <div id="reviewer-hub-mascot" class="mb-2"></div>

      <div class="grid grid-2 mb-3">
        ${modulesHtml}
      </div>

      <div class="card">
        <h3>Bookmarked Topics (${bookmarkedIds.length})</h3>
        <div class="keyword-chips">${bookmarksHtml}</div>
      </div>
    `;

    BAB.Mascot.renderWidget(document.getElementById("reviewer-hub-mascot"), {
      state: "encouraging",
      message: lastTopic
        ? `Ready to continue where you left off (${lastTopic.sourceRef}: ${lastTopic.title})?`
        : "Pick Module 1 or Module 2 below! Mark each topic complete to earn +10 XP."
    });
  }

  function renderCallout(c) {
    const esc = BAB.Utils.escapeHtml;
    const typeClass = {
      important: "callout-important",
      remember: "callout-remember",
      formula: "callout-formula",
      example: "callout-example",
      steps: "callout-steps",
      safety: "callout-safety",
      "source-note": "callout-source-note"
    }[c.type] || "callout-important";

    let inner = `<div class="callout-label">${esc(c.label)}</div>`;
    if (c.formulas) {
      inner += `<div>${c.formulas.map((f) => `<div class="formula-box">${esc(f)}</div>`).join("<br>")}</div>`;
    }
    if (c.steps) {
      inner += `<ol class="step-list">${c.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>`;
    }
    if (c.text) {
      inner += `<div style="white-space:pre-line;">${esc(c.text)}</div>`;
    }
    return `<div class="callout ${typeClass}">${inner}</div>`;
  }

  function renderModule(container, moduleId, params = {}) {
    const mod = BAB.Content.getModule(moduleId);
    const user = BAB.Storage.getActiveUserData();
    if (!mod || !user) {
      BAB.Router.navigate("reviewer");
      return;
    }

    const esc = BAB.Utils.escapeHtml;
    const searchQuery = params.q || "";
    const filteredTopics = BAB.Content.searchTopics(searchQuery, moduleId);
    const completedSet = new Set(user.reviewerProgress.completedTopics || []);
    const bookmarkSet = new Set(user.bookmarks || []);

    let activeTopic =
      (params.topic && mod.topics.find((t) => t.id === params.topic)) ||
      (user.reviewerProgress.lastModuleId === moduleId &&
        mod.topics.find((t) => t.id === user.reviewerProgress.lastTopicId)) ||
      filteredTopics[0] ||
      mod.topics[0];

    // Record last studied topic
    BAB.Storage.updateActiveUserData((u) => {
      u.reviewerProgress.lastModuleId = moduleId;
      u.reviewerProgress.lastTopicId = activeTopic.id;
      return u;
    });

    const activeIdx = mod.topics.findIndex((t) => t.id === activeTopic.id);
    const prevTopic = activeIdx > 0 ? mod.topics[activeIdx - 1] : null;
    const nextTopic = activeIdx < mod.topics.length - 1 ? mod.topics[activeIdx + 1] : null;
    const isCompleted = completedSet.has(activeTopic.id);
    const isBookmarked = bookmarkSet.has(activeTopic.id);
    const modDoneCount = mod.topics.filter((t) => completedSet.has(t.id)).length;
    const modPct = Math.round((modDoneCount / mod.topics.length) * 100);

    container.innerHTML = `
      <div class="page-header reviewer-actions">
        <div>
          <div class="flex-row mb-1">
            <a href="#/reviewer" class="btn btn-ghost btn-sm">← All Modules</a>
            <span class="badge">${modDoneCount}/${mod.topics.length} Complete (${modPct}%)</span>
          </div>
          <h1>${esc(mod.title)}</h1>
          <p class="page-subtitle">Source: ${esc(mod.sourceFile)}</p>
        </div>
        <div class="flex-row">
          <button type="button" id="print-reviewer-btn" class="btn btn-secondary btn-sm">Print Notes</button>
          <a href="#/quiz?module=${esc(moduleId)}" class="btn btn-primary btn-sm">Practice This Module</a>
        </div>
      </div>

      <div id="reviewer-mascot-slot" class="mb-2"></div>

      <div class="reviewer-layout">
        <aside class="topic-list-panel" aria-label="Module Topics">
          <div class="form-group" style="margin-bottom:0.75rem;">
            <label class="form-label" for="topic-search-input">Search Topics</label>
            <input
              type="search"
              id="topic-search-input"
              class="form-input"
              placeholder="Search term, formula, slide..."
              value="${esc(searchQuery)}"
            />
          </div>
          <div id="topic-nav-list">
            ${
              filteredTopics.length
                ? filteredTopics
                    .map((t) => {
                      const done = completedSet.has(t.id);
                      const active = t.id === activeTopic.id;
                      return `
                        <button
                          type="button"
                          class="topic-nav-item ${active ? "active" : ""}"
                          data-topic-id="${esc(t.id)}"
                        >
                          <span class="topic-status-dot ${done ? "done" : ""}" aria-hidden="true">${done ? "✓" : ""}</span>
                          <span>
                            <strong>${esc(t.sourceRef)}</strong><br/>
                            <span>${esc(t.title)}</span>
                          </span>
                        </button>
                      `;
                    })
                    .join("")
                : `<p class="stat-note">No topics match "${esc(searchQuery)}".</p>`
            }
          </div>
        </aside>

        <article class="reviewer-article">
          <div class="flex-between mb-2">
            <span class="source-ref-pill">Source Reference: ${esc(activeTopic.sourceRef)} · ${esc(mod.shortTitle)}</span>
            <div class="flex-row reviewer-actions">
              <button type="button" id="bookmark-topic-btn" class="btn btn-secondary btn-sm">
                ${isBookmarked ? "★ Bookmarked" : "☆ Bookmark"}
              </button>
              <button type="button" id="complete-topic-btn" class="btn ${isCompleted ? "btn-success" : "btn-primary"} btn-sm">
                ${isCompleted ? "✓ Completed" : "Mark as Completed (+10 XP)"}
              </button>
            </div>
          </div>

          <h2>${esc(activeTopic.title)}</h2>

          <div class="callout callout-important">
            <div class="callout-label">DEFINITION</div>
            <div>${esc(activeTopic.definition)}</div>
          </div>

          <h3>Detailed Explanation</h3>
          <p>${activeTopic.explanation}</p>

          ${
            activeTopic.keywords && activeTopic.keywords.length
              ? `
                <h3>Important Keywords</h3>
                <div class="keyword-chips">
                  ${activeTopic.keywords.map((k) => `<span class="keyword-chip">${esc(k)}</span>`).join("")}
                </div>
              `
              : ""
          }

          ${
            activeTopic.keyFacts && activeTopic.keyFacts.length
              ? `
                <h3>Key Facts</h3>
                <ul>
                  ${activeTopic.keyFacts.map((f) => `<li>${esc(f)}</li>`).join("")}
                </ul>
              `
              : ""
          }

          ${
            activeTopic.table
              ? `
                <div class="table-wrap mt-2 mb-2">
                  <table>
                    <thead>
                      <tr>${activeTopic.table.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr>
                    </thead>
                    <tbody>
                      ${activeTopic.table.rows
                        .map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`)
                        .join("")}
                    </tbody>
                  </table>
                </div>
              `
              : ""
          }

          ${(activeTopic.callouts || []).map(renderCallout).join("")}

          <div class="callout callout-remember">
            <div class="callout-label">QUICK RECAP</div>
            <div>${esc(activeTopic.recap)}</div>
          </div>

          <div class="flex-between mt-3 reviewer-actions">
            <div>
              ${
                prevTopic
                  ? `<a href="#/${moduleId}?topic=${esc(prevTopic.id)}" class="btn btn-secondary">← ${esc(prevTopic.sourceRef)}</a>`
                  : ""
              }
            </div>
            <div>
              ${
                nextTopic
                  ? `<a href="#/${moduleId}?topic=${esc(nextTopic.id)}" class="btn btn-primary">Next: ${esc(nextTopic.sourceRef)} →</a>`
                  : `<a href="#/quiz?module=${esc(moduleId)}" class="btn btn-success">Finish &amp; Practice Quiz →</a>`
              }
            </div>
          </div>
        </article>
      </div>
    `;

    BAB.Mascot.renderWidget(document.getElementById("reviewer-mascot-slot"), {
      state: isCompleted ? "happy" : "idle",
      compact: true,
      message: isCompleted
        ? `Nice! You completed ${activeTopic.sourceRef}. Keep the momentum going!`
        : `Studying ${activeTopic.sourceRef}: ${activeTopic.title}. Mark it complete when ready!`
    });

    // Event bindings
    const searchInput = document.getElementById("topic-search-input");
    if (searchInput) {
      let timer = null;
      searchInput.addEventListener("input", () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          BAB.Router.navigate(moduleId, { topic: activeTopic.id, q: searchInput.value });
        }, 250);
      });
    }

    container.querySelectorAll("[data-topic-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tid = btn.getAttribute("data-topic-id");
        BAB.Router.navigate(moduleId, { topic: tid, q: searchQuery });
      });
    });

    document.getElementById("print-reviewer-btn")?.addEventListener("click", () => window.print());

    document.getElementById("bookmark-topic-btn")?.addEventListener("click", () => {
      BAB.Storage.updateActiveUserData((u) => {
        const idx = u.bookmarks.indexOf(activeTopic.id);
        if (idx >= 0) {
          u.bookmarks.splice(idx, 1);
          BAB.Utils.showToast("Removed from bookmarks.", "info");
        } else {
          u.bookmarks.push(activeTopic.id);
          BAB.Utils.showToast("Topic bookmarked!", "success");
        }
        return u;
      });
      renderModule(container, moduleId, { topic: activeTopic.id, q: searchQuery });
    });

    document.getElementById("complete-topic-btn")?.addEventListener("click", () => {
      const outcome = BAB.Rewards.completeTopic(activeTopic.id, moduleId);
      if (outcome.alreadyCompleted) {
        BAB.Utils.showToast("This topic is already marked completed.", "info");
      } else {
        BAB.Utils.showToast(`Topic completed! +${outcome.xpEarned} XP`, "success");
        if (outcome.moduleCompletedBonus > 0) {
          BAB.Mascot.celebrateModuleModal(mod.title, outcome.moduleCompletedBonus);
        }
      }
      renderModule(container, moduleId, { topic: activeTopic.id, q: searchQuery });
    });
  }

  return {
    renderHub,
    renderModule
  };
})();
