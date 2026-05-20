const PRODUCTION_API = "https://jcu.onrender.com";

const API_BASE = (
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? PRODUCTION_API : "")
).replace(/\/$/, "");

export const API_URL = API_BASE || window.location.origin;

export function apiUrl(path) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${API_BASE}${normalizedPath}`;
}

export async function checkApiHealth() {
  try {
    const res = await fetch(apiUrl("/api/health"));
    if (!res.ok) return false;
    const data = await res.json();
    return data.status === "ok";
  } catch {
    return false;
  }
}

if (import.meta.env.DEV) {
  console.info("[JCU] API base URL:", API_BASE || "(local proxy → localhost:5001)");
}
