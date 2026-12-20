import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { FOOTER_COLUMNS, FOOTER_SOCIAL_LINKS } from "../lib/landing-footer";

const repoRoot = path.resolve(__dirname, "..");

describe("landing footer links", () => {
  it("contains no placeholder # destinations", () => {
    const allItems = FOOTER_COLUMNS.flatMap((col) => col.links);

    for (const item of allItems) {
      if (item.comingSoon) {
        expect(item.href).toBeUndefined();
      } else {
        expect(item.href).toBeTruthy();
        expect(item.href).not.toBe("#");
      }
    }

    for (const social of FOOTER_SOCIAL_LINKS) {
      expect(social.href).toMatch(/^https:\/\//);
    }
  });

  it("points all internal routes to existing pages or landing anchors", () => {
    const landingSource = readFileSync(path.join(repoRoot, "app/page.tsx"), "utf8");
    const internalLinks = FOOTER_COLUMNS.flatMap((col) => col.links).filter(
      (item) => item.href?.startsWith("/")
    );

    expect(internalLinks.length).toBeGreaterThan(0);

    for (const item of internalLinks) {
      const [routePath, hash] = item.href!.split("#");
      const pageFile =
        routePath === "/"
          ? path.join(repoRoot, "app/page.tsx")
          : path.join(repoRoot, "app", routePath.slice(1), "page.tsx");

      expect(existsSync(pageFile)).toBe(true);
      if (hash) {
        expect(landingSource).toContain(`id="${hash}"`);
      }
    }
  });

  it("does not leave placeholder href=\"#\" links in app/page.tsx", () => {
    const landingSource = readFileSync(path.join(repoRoot, "app/page.tsx"), "utf8");
    expect(landingSource).toContain("FOOTER_COLUMNS");
    expect(landingSource).not.toMatch(/href=["']#["']/);
  });
});
