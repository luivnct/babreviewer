/* =========================================================
   BABREVIEWER — Hash-Based SPA Router with Auth Guard
   ========================================================= */

window.BAB = window.BAB || {};

BAB.Router = (function () {
  const routes = {};
  const PUBLIC_ROUTES = new Set(["landing", "login", "register"]);

  function register(path, handler) {
    routes[path] = handler;
  }

  function parseHash() {
    const raw = window.location.hash || "#/landing";
    const cleaned = raw.replace(/^#\/?/, "");
    const [pathPart, queryPart] = cleaned.split("?");
    const path = pathPart || "landing";
    const params = {};
    if (queryPart) {
      new URLSearchParams(queryPart).forEach((v, k) => {
        params[k] = v;
      });
    }
    return { path, params };
  }

  function navigate(path, params = {}) {
    const qs = new URLSearchParams(params).toString();
    const target = qs ? `#/${path}?${qs}` : `#/${path}`;
    if (window.location.hash === target) {
      renderCurrentRoute();
    } else {
      window.location.hash = target;
    }
  }

  function renderCurrentRoute() {
    const { path, params } = parseHash();
    const isLoggedIn = Boolean(BAB.Storage.getActiveUserId());

    if (!isLoggedIn && !PUBLIC_ROUTES.has(path)) {
      BAB.Utils.showToast("Please log in to access that page.", "warning");
      window.location.hash = "#/login";
      return;
    }

    if (isLoggedIn && (path === "login" || path === "register")) {
      window.location.hash = "#/dashboard";
      return;
    }

    const handler = routes[path] || routes["landing"];
    const container = document.getElementById("page-container");
    if (!container || !handler) return;

    try {
      BAB.App.updateChrome(path);
      handler(container, params);
    } catch (err) {
      console.error("Route render error:", err);
      container.innerHTML = `<div class="card"><h2>Unable to render page</h2><p>${BAB.Utils.escapeHtml(err.message || String(err))}</p><a href="#/landing" class="btn btn-primary">Return Home</a></div>`;
    }
    const mainEl = document.getElementById("main-content");
    if (mainEl) mainEl.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function init() {
    window.addEventListener("hashchange", renderCurrentRoute);
    renderCurrentRoute();
  }

  return {
    register,
    navigate,
    renderCurrentRoute,
    parseHash,
    init
  };
})();
