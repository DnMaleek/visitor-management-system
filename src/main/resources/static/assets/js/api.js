const API_URL = "/api";

function getTokenExpiration(token) {
    const payloadPart = token.split(".")[1];
    if (!payloadPart) return null;

    try {
        const base64 = payloadPart.replace(/-/g, "+").replace(/_/g, "/");
        const payload = JSON.parse(atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, "=")));
        const expiration = Number(payload.exp);
        return Number.isFinite(expiration) ? expiration * 1000 : null;
    } catch {
        return null;
    }
}

function expireSession() {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("role");

    if (window.location.pathname !== "/login.html") {
        window.location.replace("/login.html");
    }
}

function scheduleTokenExpiration() {
    const token = localStorage.getItem("token");
    if (!token) return;

    const expiration = getTokenExpiration(token);
    if (expiration === null) return;

    const delay = expiration - Date.now();
    if (delay <= 0) {
        expireSession();
        return;
    }

    window.setTimeout(() => {
        if (localStorage.getItem("token") !== token) return;
        if (Date.now() >= expiration) {
            expireSession();
        } else {
            scheduleTokenExpiration();
        }
    }, delay);
}

scheduleTokenExpiration();

/**
 * Central fetch helper.
 * - For list/action endpoints:  returns result.data  (the plain array / object)
 * - For auth endpoints:         callers should use  apiRaw()  to get the full ApiResponse
 */
async function api(endpoint, method = "GET", body = null) {
    const token = localStorage.getItem("token");

    const options = {
        method,
        headers: { "Content-Type": "application/json" },
    };

    if (token) options.headers.Authorization = `Bearer ${token}`;
    if (body)  options.body = JSON.stringify(body);

    const response = await fetch(API_URL + endpoint, options);
    const result   = await response.json();

    // Auto-unwrap ApiResponse { success, message, data }
    if (result && typeof result === "object" && "success" in result) {
        return result.data ?? result;
    }
    return result;
}

/** Returns the full ApiResponse object — used by auth.js */
async function apiRaw(endpoint, method = "GET", body = null) {
    const token = localStorage.getItem("token");

    const options = {
        method,
        headers: { "Content-Type": "application/json" },
    };

    if (token) options.headers.Authorization = `Bearer ${token}`;
    if (body)  options.body = JSON.stringify(body);

    const response = await fetch(API_URL + endpoint, options);
    return await response.json();
}
