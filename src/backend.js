// The application also derives the upload host by removing the final /api.
const configuredUrl = import.meta.env.VITE_API_URL?.trim() || "/api";
const backend = configuredUrl.replace(/\/+$/, "");

export const API_BASE = backend.endsWith("/api") ? backend : backend + "/api";
