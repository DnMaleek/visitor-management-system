async function loadComponent(element, file) {
  const response = await fetch(file);
  document.querySelector(element).innerHTML = await response.text();
}

async function setupLayout() {
  await loadComponent("#sidebar", "../../components/sidebar.html");
  await loadComponent("#navbar",  "../../components/navbar.html");

  const username = localStorage.getItem("username") || "User";
  const role     = localStorage.getItem("role") || "";

  buildMenu();
  setupResponsiveTables();
  setupSidebarControls();

  document.getElementById("username").innerText  = username;
  document.getElementById("userInitial").innerText = username.charAt(0).toUpperCase();

  const roleEl = document.getElementById("roleLabel");
  if (roleEl) {
    roleEl.innerText = role.replace("_", " ");
  }

  // Highlight active link
  const path = window.location.pathname;
  document.querySelectorAll(".menu").forEach(link => {
    if (link.href && link.href.includes(path)) link.classList.add("active");
  });
}

function setupResponsiveTables() {
  document.querySelectorAll(".table").forEach(table => {
    const headers = [...table.querySelectorAll("thead th")]
      .map(header => header.textContent.trim());
    const body = table.tBodies[0];
    if (!headers.length || !body) return;

    const setLabels = () => {
      [...body.rows].forEach(row => {
        if (row.cells.length !== headers.length ||
            [...row.cells].some(cell => cell.colSpan !== 1)) return;

        [...row.cells].forEach((cell, index) => {
          cell.dataset.label = headers[index];
        });
      });
    };

    setLabels();
    new MutationObserver(setLabels).observe(body, { childList: true, subtree: true });
  });
}

function setupSidebarControls() {
  const toggle = document.getElementById("sidebarToggle");
  if (!toggle) return;

  toggle.addEventListener("click", () => toggleSidebar());
  document.querySelectorAll(".sidebar .menu").forEach(link => {
    link.addEventListener("click", () => toggleSidebar(false));
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && document.body.classList.contains("sidebar-open")) {
      toggleSidebar(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900 && document.body.classList.contains("sidebar-open")) {
      toggleSidebar(false, false);
    }
  });
}

function toggleSidebar(open = !document.body.classList.contains("sidebar-open"), restoreFocus = true) {
  const toggle = document.getElementById("sidebarToggle");
  document.body.classList.toggle("sidebar-open", open);
  toggle?.setAttribute("aria-expanded", String(open));
  toggle?.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");

  if (open) {
    document.querySelector(".sidebar .menu")?.focus();
  } else if (restoreFocus) {
    toggle?.focus();
  }
}

// ── SVG icons ─────────────────────────────────────────────────
const IC = {
  dashboard:   `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z"/></svg>`,
  users:       `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"/></svg>`,
  departments: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21"/></svg>`,
  pending:     `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
  visitors:    `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"/></svg>`,
  register:    `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zM3 19.235v-.11a6.375 6.375 0 0112.75 0v.109A12.318 12.318 0 019.374 21c-2.331 0-4.512-.645-6.374-1.766z"/></svg>`,
  checkin:     `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 9V5.25A2.25 2.25 0 0110.5 3h6a2.25 2.25 0 012.25 2.25v13.5A2.25 2.25 0 0116.5 21h-6a2.25 2.25 0 01-2.25-2.25V15M12 9l3 3m0 0l-3 3m3-3H2.25"/></svg>`,
  checkout:    `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9"/></svg>`,
  profile:     `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"/></svg>`,
};

function buildMenu() {
  const role = localStorage.getItem("role");
  let html = "";

  if (role === "ADMIN") {
    html += `<span class="sidebar-section-label">Admin</span>
      <a class="menu" href="/pages/admin/dashboard.html">${IC.dashboard} Dashboard</a>
      <a class="menu" href="/pages/admin/users.html">${IC.users} Users</a>
      <a class="menu" href="/pages/admin/departments.html">${IC.departments} Departments</a>
      <a class="menu" href="/pages/admin/visitors.html">${IC.visitors} Visitors</a>`;
  }

  if (role === "HOST") {
    html += `<span class="sidebar-section-label">Host</span>
      <a class="menu" href="/pages/host/pending.html">${IC.pending} Pending Visitors</a>
      <a class="menu" href="/pages/host/visitors.html">${IC.visitors} My Visitors</a>`;
  }

  if (role === "SECURITY_GUARD") {
    html += `<span class="sidebar-section-label">Security</span>
      <a class="menu" href="/pages/security/register.html">${IC.register} Register Visitor</a>
      <a class="menu" href="/pages/security/checkin.html">${IC.checkin} Check In</a>
      <a class="menu" href="/pages/security/checkout.html">${IC.checkout} Check Out</a>
      <a class="menu" href="/pages/security/today.html">${IC.visitors} Today's Visitors</a>`;
  }

  // My Profile — available to every role
  html += `<span class="sidebar-section-label" style="margin-top:8px;">Account</span>
    <a class="menu" href="/pages/profile.html">${IC.profile} My Profile</a>`;

  document.getElementById("menu").innerHTML = html;
}

function logout() {
  localStorage.clear();
  location = "../../login.html";
}

// ── Toast helper (used by all pages) ──────────────────────────
function showToast(message, type = "success") {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const successIcon = `<svg class="toast-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`;
  const errorIcon   = `<svg class="toast-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"/></svg>`;

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `${type === "success" ? successIcon : errorIcon} ${message}`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}
