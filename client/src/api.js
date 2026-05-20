const RENDER_API = "https://jcu.onrender.com";

function resolveApiBase() {
  const envUrl = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

  // Ignore if env points at the frontend (common misconfiguration on Vercel)
  if (envUrl && !envUrl.includes("vercel.app")) {
    return envUrl;
  }

  // Local dev → use Vite proxy (empty base = relative /api URLs)
  if (import.meta.env.DEV) {
    return "";
  }

  // Production (Vercel, etc.) → always hit Render backend
  return RENDER_API;
}

export const API_BASE = resolveApiBase();
export const API_URL = API_BASE || RENDER_API;

export function apiUrl(path) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const base = API_BASE || RENDER_API;
  return `${base}${normalizedPath}`;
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
