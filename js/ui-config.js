// Konfigurasi UI dan pengaturan tampilan aplikasi web movie
const DEFAULT_UI_CONFIG = {
  theme: "dark", // "dark" | "light"
  itemsPerPage: 12,
  gridColumns: 4,
  showRatings: true,
  showYearBadge: true,
  defaultCategory: "popular",
  compactCardMode: false
};

const STORAGE_KEY = "movie_app_ui_config_v1";

function loadUiConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { ...DEFAULT_UI_CONFIG };
    }
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_UI_CONFIG,
      ...parsed
    };
  } catch (err) {
    console.warn("Gagal memuat konfigurasi UI, memakai default:", err);
    return { ...DEFAULT_UI_CONFIG };
  }
}

function saveUiConfig(nextConfig) {
  const merged = {
    ...loadUiConfig(),
    ...nextConfig
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
  return merged;
}

function setThemeMode(mode) {
  const validMode = mode === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", validMode);
  return saveUiConfig({ theme: validMode });
}

function toggleThemeMode() {
  const current = loadUiConfig();
  const nextMode = current.theme === "dark" ? "light" : "dark";
  return setThemeMode(nextMode);
}

function resetUiConfig() {
  localStorage.removeItem(STORAGE_KEY);
  document.documentElement.setAttribute("data-theme", DEFAULT_UI_CONFIG.theme);
  return { ...DEFAULT_UI_CONFIG };
}

function initUiConfig() {
  const config = loadUiConfig();
  document.documentElement.setAttribute("data-theme", config.theme);
  return config;
}

if (typeof window !== "undefined") {
  window.addEventListener("DOMContentLoaded", () => {
    initUiConfig();
  });
}
