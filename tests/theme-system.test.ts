import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const repoRoot = path.resolve(__dirname, "..");
const read = (relativePath: string) =>
  readFileSync(path.join(repoRoot, relativePath), "utf8");

describe("global light/dark theme system", () => {
  it("keeps the dark palette as the default token set", () => {
    const css = read("app/globals.css");
    const start = css.indexOf(":root {");
    const rootBlock = css.slice(start, css.indexOf("}", start));
    expect(rootBlock).toContain("--canvas: #090909");
    expect(rootBlock).toContain("--surface-1: #141414");
    expect(rootBlock).toContain("--ink: #ffffff");
  });

  it("defines a light token set scoped to html[data-theme=light]", () => {
    const css = read("app/globals.css");
    const lightBlock = css.slice(css.indexOf('html[data-theme="light"] {'));
    expect(lightBlock.length).toBeGreaterThan(0);
    expect(lightBlock).toMatch(/--canvas:\s*#f6f6f7/);
    expect(lightBlock).toMatch(/--ink:\s*#0b0b0d/);
    expect(lightBlock).toContain("color-scheme: light");
  });

  it("remaps legacy dark literals so every page follows the active theme", () => {
    const css = read("app/globals.css");
    expect(css).toContain('html[data-theme="light"] .bg-\\[\\#090909\\]');
    expect(css).toContain('html[data-theme="light"] .text-white');
  });

  it("smoothly transitions theme changes and honours reduced motion", () => {
    const css = read("app/globals.css");
    expect(css).toContain("data-theme-transition");
    expect(css).toContain("prefers-reduced-motion: reduce");
  });

  it("mounts the theme provider and pre-paint script in the root layout", () => {
    const layout = read("app/layout.tsx");
    expect(layout).toContain("ThemeProvider");
    expect(layout).toContain("themeInitScript");
    expect(layout).toContain("beforeInteractive");
    expect(layout).toContain("suppressHydrationWarning");
    expect(layout).toContain('data-theme="dark"');
    expect(layout).toContain("ThemedToaster");
    expect(layout).not.toContain("#090909");
    expect(layout).not.toContain("#141414");
  });

  it("defaults to dark mode and persists the selected theme", () => {
    const provider = read("components/theme/theme-provider.tsx");
    expect(provider).toContain('export const DEFAULT_THEME: Theme = "dark"');
    expect(provider).toContain("localStorage");
    expect(provider).toContain("THEME_STORAGE_KEY");
    expect(provider).toContain('"data-theme"');
  });

  it("renders the header theme toggle in the marketing and app headers", () => {
    expect(read("components/landing/nav.tsx")).toContain("ThemeToggle");
    expect(read("components/navigation/app-nav.tsx")).toContain("ThemeToggle");
  });

  it("gives the toggle an accessible label and respects reduced motion", () => {
    const toggle = read("components/ui/theme-toggle.tsx");
    expect(toggle).toContain("aria-label");
    expect(toggle).toContain("useReducedMotion");
    expect(toggle).toContain("Switch to light mode");
    expect(toggle).toContain("Switch to dark mode");
  });

  it("uses shared theme tokens in the header chrome", () => {
    const nav = read("components/landing/nav.tsx");
    const appNav = read("components/navigation/app-nav.tsx");
    expect(nav).toContain("bg-canvas/95");
    expect(nav).toContain("text-ink-muted");
    expect(appNav).toContain("bg-canvas");
    expect(appNav).toContain("text-ink");
  });
});
