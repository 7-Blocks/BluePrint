"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";

export type Theme = "dark" | "light";

/** Blueprint ships in dark mode; light mode is always an explicit opt-in. */
export const DEFAULT_THEME: Theme = "dark";
export const THEME_STORAGE_KEY = "blueprint-theme";
export const THEME_ATTRIBUTE = "data-theme";
const THEME_TRANSITION_ATTRIBUTE = "data-theme-transition";
const THEME_TRANSITION_MS = 220;

type ThemeContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

/**
 * Tiny inline script injected in <head> so the stored theme is applied
 * before the first paint. Prevents the wrong theme from flashing and
 * keeps server-rendered markup and the client tree in sync.
 */
export const themeInitScript = `(function(){try{var k="${THEME_STORAGE_KEY}",s=window.localStorage.getItem(k),t=(s==="light"||s==="dark")?s:"${DEFAULT_THEME}";var r=document.documentElement;r.setAttribute("${THEME_ATTRIBUTE}",t);r.style.colorScheme=t;}catch(e){document.documentElement.setAttribute("${THEME_ATTRIBUTE}","${DEFAULT_THEME}");}})();`;

function isTheme(value: unknown): value is Theme {
  return value === "dark" || value === "light";
}

function readStoredTheme(): Theme | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isTheme(stored) ? stored : null;
  } catch {
    return null;
  }
}

function readDocumentTheme(): Theme | null {
  if (typeof document === "undefined") return null;
  const attr = document.documentElement.getAttribute(THEME_ATTRIBUTE);
  return isTheme(attr) ? attr : null;
}

let transitionTimer: ReturnType<typeof setTimeout> | undefined;

/** Applies the theme to <html> and runs the short cross-fade transition. */
function applyTheme(theme: Theme, { animate = true } = {}) {
  const root = document.documentElement;
  if (root.getAttribute(THEME_ATTRIBUTE) === theme) return;

  const prefersReducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (animate && !prefersReducedMotion) {
    root.setAttribute(THEME_TRANSITION_ATTRIBUTE, "");
    if (transitionTimer) clearTimeout(transitionTimer);
    transitionTimer = setTimeout(() => {
      root.removeAttribute(THEME_TRANSITION_ATTRIBUTE);
    }, THEME_TRANSITION_MS);
  }

  root.setAttribute(THEME_ATTRIBUTE, theme);
  root.style.colorScheme = theme;
}

/* ------------------------------------------------------------------ */
/* External store so the theme survives navigation, refreshes and      */
/* other tabs, and can be read without a hydration mismatch.           */
/* ------------------------------------------------------------------ */

const listeners = new Set<() => void>();

function emitThemeChange() {
  listeners.forEach((listener) => listener());
}

function handleStorageEvent(event: StorageEvent) {
  if (event.key !== THEME_STORAGE_KEY) return;
  const next = isTheme(event.newValue) ? event.newValue : DEFAULT_THEME;
  applyTheme(next);
  emitThemeChange();
}

function subscribeToTheme(callback: () => void) {
  listeners.add(callback);
  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorageEvent);
  }
  return () => {
    listeners.delete(callback);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorageEvent);
    }
  };
}

function getThemeSnapshot(): Theme {
  return readStoredTheme() ?? readDocumentTheme() ?? DEFAULT_THEME;
}

function getServerThemeSnapshot(): Theme {
  return DEFAULT_THEME;
}

export function ThemeProvider({
  children,
  defaultTheme = DEFAULT_THEME,
}: {
  children: React.ReactNode;
  defaultTheme?: Theme;
}) {
  // The pre-paint init script already applied `data-theme`, so the client
  // snapshot matches the visible theme on the very first hydration pass.
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  const setTheme = useCallback(
    (next: Theme) => {
      applyTheme(next);
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        /* storage can be unavailable in private mode — the theme still applies */
      }
      emitThemeChange();
    },
    []
  );

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  const value = useMemo(
    () => ({ theme: theme ?? defaultTheme, setTheme, toggleTheme }),
    [theme, defaultTheme, setTheme, toggleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  // Fallback keeps standalone renders (tests, isolated previews) working;
  // inside the app the provider above always supplies the shared state.
  const [fallbackTheme, setFallbackTheme] = useState<Theme>(DEFAULT_THEME);

  const fallback = useMemo<ThemeContextValue>(
    () => ({
      theme: fallbackTheme,
      setTheme: (next: Theme) => {
        setFallbackTheme(next);
        applyTheme(next);
      },
      toggleTheme: () => {
        const next = fallbackTheme === "dark" ? "light" : "dark";
        setFallbackTheme(next);
        applyTheme(next);
      },
    }),
    [fallbackTheme]
  );

  return context ?? fallback;
}
