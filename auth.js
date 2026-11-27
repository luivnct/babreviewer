/* =========================================================
   BABREVIEWER — Local Authentication (Web Crypto PBKDF2)
   ========================================================= */

window.BAB = window.BAB || {};

BAB.Auth = (function () {
  const ITERATIONS = 100000;

  function toHex(buffer) {
    return Array.from(new Uint8Array(buffer))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  function fromHex(hex) {
    const bytes = new Uint8Array(hex.length / 2);
    for (let i = 0; i < bytes.length; i++) {
      bytes[i] = parseInt(hex.substr(i * 2, 2), 16);
    }
    return bytes;
  }

  function generateSaltHex() {
    const arr = new Uint8Array(16);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(arr);
    } else {
      for (let i = 0; i < arr.length; i++) arr[i] = Math.floor(Math.random() * 256);
    }
    return toHex(arr);
  }

  async function hashPassword(password, saltHex) {
    if (window.crypto && window.crypto.subtle) {
      const enc = new TextEncoder();
      const keyMaterial = await window.crypto.subtle.importKey(
        "raw",
        enc.encode(password),
        { name: "PBKDF2" },
        false,
        ["deriveBits"]
      );
      const derived = await window.crypto.subtle.deriveBits(
        {
          name: "PBKDF2",
          salt: fromHex(saltHex),
          iterations: ITERATIONS,
          hash: "SHA-256"
        },
        keyMaterial,
        256
      );
      return toHex(derived);
    }
    throw new Error("Web Crypto API is required for secure password hashing.");
  }

  async function register({ fullName, username, password, confirmPassword }) {
    const cleanName = (fullName || "").trim();
    const cleanUser = (username || "").trim();
    const normalizedUser = cleanUser.toLowerCase();

    if (!cleanName) return { ok: false, error: "Full name is required." };
    if (!cleanUser || cleanUser.length < 3) {
      return { ok: false, error: "Username must be at least 3 characters." };
    }
    if (!/^[a-zA-Z0-9_.-]+$/.test(cleanUser)) {
      return { ok: false, error: "Username may only contain letters, numbers, dots, underscores, or hyphens." };
    }
    if (!password || password.length < 6) {
      return { ok: false, error: "Password must be at least 6 characters." };
    }
    if (password !== confirmPassword) {
      return { ok: false, error: "Password and confirmation do not match." };
    }

    const db = BAB.Storage.loadDB();
    const duplicate = Object.values(db.accounts).some(
      (acc) => acc.username.toLowerCase() === normalizedUser
    );
    if (duplicate) {
      return { ok: false, error: "That username is already taken. Please choose another." };
    }

    const userId = BAB.Utils.uid("usr");
    const salt = generateSaltHex();
    const passwordHash = await hashPassword(password, salt);
    const createdAt = new Date().toISOString();

    const account = {
      userId,
      username: cleanUser,
      fullName: cleanName,
      passwordHash,
      salt,
      iterations: ITERATIONS,
      createdAt
    };

    db.accounts[userId] = account;
    db.userData[userId] = BAB.Storage.createDefaultUserData(account);
    BAB.Storage.saveDB(db);

    return { ok: true, account };
  }

  async function login({ username, password }) {
    const cleanUser = (username || "").trim().toLowerCase();
    if (!cleanUser || !password) {
      return { ok: false, error: "Please enter both username and password." };
    }

    const db = BAB.Storage.loadDB();
    const account = Object.values(db.accounts).find(
      (acc) => acc.username.toLowerCase() === cleanUser
    );
    if (!account) {
      return { ok: false, error: "Invalid username or password." };
    }

    const candidateHash = await hashPassword(password, account.salt);
    if (candidateHash !== account.passwordHash) {
      return { ok: false, error: "Invalid username or password." };
    }

    db.session = {
      userId: account.userId,
      loggedInAt: new Date().toISOString()
    };
    BAB.Storage.saveDB(db);

    if (BAB.Achievements) {
      BAB.Achievements.unlock("first_login");
    }
    if (BAB.Rewards) {
      BAB.Rewards.recordStudyActivity();
    }

    return { ok: true, account };
  }

  function logout() {
    const db = BAB.Storage.loadDB();
    db.session = null;
    BAB.Storage.saveDB(db);
    BAB.App.applyTheme(BAB.Storage.getGlobalTheme());
    BAB.Utils.showToast("You have been logged out.", "info");
    BAB.Router.navigate("login");
  }

  function renderLocalNoticeHtml() {
    return `
      <div class="alert alert-info mt-2" role="note">
        <strong>Local-Only Account Notice:</strong>
        <ul style="margin:0.4rem 0 0;padding-left:1.2rem;font-size:0.85rem;">
          <li>Accounts and study progress are stored locally in this browser's storage.</li>
          <li>Data is not automatically synchronized across different devices or browsers.</li>
          <li>Clearing browser site data can remove local accounts and saved progress.</li>
          <li>This is a local educational authentication system (not server-grade auth), and there is no email-based password recovery.</li>
        </ul>
      </div>
    `;
  }

  function renderRegister(container) {
    container.innerHTML = `
      <div class="auth-wrapper">
        <div class="card">
          <div class="mb-2">
            <h1>Create Student Account</h1>
            <p class="page-subtitle">Register a local account to save your reviewer progress, quizzes, and mascot rewards.</p>
          </div>
          <form id="register-form" novalidate>
            <div class="form-group">
              <label class="form-label" for="reg-fullname">Full Name</label>
              <input class="form-input" id="reg-fullname" name="fullName" type="text" required autocomplete="name" placeholder="e.g., Maria Santos" />
            </div>
            <div class="form-group">
              <label class="form-label" for="reg-username">Username</label>
              <input class="form-input" id="reg-username" name="username" type="text" required autocomplete="username" placeholder="e.g., mariasantos" />
            </div>
            <div class="form-group">
              <label class="form-label" for="reg-password">Password</label>
              <input class="form-input" id="reg-password" name="password" type="password" required autocomplete="new-password" placeholder="At least 6 characters" />
            </div>
            <div class="form-group">
              <label class="form-label" for="reg-confirm">Confirm Password</label>
              <input class="form-input" id="reg-confirm" name="confirmPassword" type="password" required autocomplete="new-password" placeholder="Re-enter password" />
            </div>
            <div id="reg-error" class="form-error mb-2" role="alert" hidden></div>
            <button type="submit" class="btn btn-primary btn-full">Create Account</button>
          </form>
          <p class="mt-2" style="text-align:center;font-size:0.9rem;">
            Already have an account? <a href="#/login">Log in here</a>
          </p>
          ${renderLocalNoticeHtml()}
        </div>
      </div>
    `;

    const form = document.getElementById("register-form");
    const errEl = document.getElementById("reg-error");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      errEl.hidden = true;
      const result = await register({
        fullName: form.fullName.value,
        username: form.username.value,
        password: form.password.value,
        confirmPassword: form.confirmPassword.value
      });
      if (!result.ok) {
        errEl.textContent = result.error;
        errEl.hidden = false;
        return;
      }
      BAB.Utils.showToast("Account created! Please log in.", "success");
      BAB.Router.navigate("login");
    });
  }

  function renderLogin(container) {
    container.innerHTML = `
      <div class="auth-wrapper">
        <div class="card">
          <div class="mb-2">
            <h1>Welcome Back</h1>
            <p class="page-subtitle">Log in to continue studying with Babi on BABREVIEWER.</p>
          </div>
          <form id="login-form" novalidate>
            <div class="form-group">
              <label class="form-label" for="login-username">Username</label>
              <input class="form-input" id="login-username" name="username" type="text" required autocomplete="username" placeholder="Enter your username" />
            </div>
            <div class="form-group">
              <label class="form-label" for="login-password">Password</label>
              <input class="form-input" id="login-password" name="password" type="password" required autocomplete="current-password" placeholder="Enter your password" />
            </div>
            <div id="login-error" class="form-error mb-2" role="alert" hidden></div>
            <button type="submit" class="btn btn-primary btn-full">Log In</button>
          </form>
          <p class="mt-2" style="text-align:center;font-size:0.9rem;">
            New to BABREVIEWER? <a href="#/register">Create an account</a>
          </p>
          ${renderLocalNoticeHtml()}
        </div>
      </div>
    `;

    const form = document.getElementById("login-form");
    const errEl = document.getElementById("login-error");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      errEl.hidden = true;
      const result = await login({
        username: form.username.value,
        password: form.password.value
      });
      if (!result.ok) {
        errEl.textContent = result.error;
        errEl.hidden = false;
        return;
      }
      const userData = BAB.Storage.getActiveUserData();
      if (userData && userData.settings) {
        BAB.App.applyTheme(userData.settings.theme || "light");
        BAB.App.applyMotionPreference();
      }
      BAB.Utils.showToast(`Welcome, ${result.account.fullName}!`, "success");
      BAB.Router.navigate("dashboard");
    });
  }

  return {
    hashPassword,
    register,
    login,
    logout,
    renderRegister,
    renderLogin
  };
})();
