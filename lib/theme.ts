export type ColorSchemePreference = "light" | "dark" | "system";
export type ResolvedColorScheme = "light" | "dark";

const STORAGE_KEY = "color-scheme";
const EVENT_NAME = "color-scheme-change";

export function getStoredColorScheme(): "light" | "dark" | "light dark" | null {
  if (typeof window === "undefined") return null;
  try {
    const val = window.localStorage.getItem(STORAGE_KEY);
    return val === "light" || val === "dark" || val === "light dark"
      ? val
      : null;
  } catch {
    return null;
  }
}

export function getSystemColorScheme(): ResolvedColorScheme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function getEffectiveColorScheme(): ResolvedColorScheme {
  const stored = getStoredColorScheme();
  if (stored === "dark" || stored === "light") return stored;
  if (stored === "light dark") return getSystemColorScheme();
  return "light";
}

function syncMeta(content: "light" | "dark" | "light dark") {
  if (typeof document === "undefined") return;
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute("content", content);
  }
  document.documentElement.setAttribute(
    "data-color-scheme",
    content === "light dark" ? "system" : content
  );
}

export function applyColorScheme(preference: ColorSchemePreference): ResolvedColorScheme {
  if (typeof window === "undefined") return "light";

  const metaValue: "light" | "dark" | "light dark" =
    preference === "system" ? "light dark" : preference;

  try {
    window.localStorage.setItem(STORAGE_KEY, metaValue);
  } catch {
    // ignore storage errors
  }
  syncMeta(metaValue);

  window.dispatchEvent(new CustomEvent(EVENT_NAME));
  return preference === "system" ? getSystemColorScheme() : preference;
}

/**
 * Two-state toggle: flips the currently rendered scheme and persists the choice.
 */
export function toggleColorScheme(): ResolvedColorScheme {
  const current = getEffectiveColorScheme();
  const target: ResolvedColorScheme = current === "dark" ? "light" : "dark";
  return applyColorScheme(target);
}

/**
 * Subscribe to any theme change (same-tab toggle, cross-tab storage, or OS change).
 */
export function subscribeColorScheme(onChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};

  const mql = window.matchMedia("(prefers-color-scheme: dark)");
  const handleStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === STORAGE_KEY) {
      const stored = getStoredColorScheme();
      syncMeta(stored ?? "light");
      onChange();
    }
  };
  const handleMediaOrCustom = () => onChange();

  window.addEventListener(EVENT_NAME, handleMediaOrCustom);
  window.addEventListener("storage", handleStorage);
  mql.addEventListener("change", handleMediaOrCustom);

  return () => {
    window.removeEventListener(EVENT_NAME, handleMediaOrCustom);
    window.removeEventListener("storage", handleStorage);
    mql.removeEventListener("change", handleMediaOrCustom);
  };
}
