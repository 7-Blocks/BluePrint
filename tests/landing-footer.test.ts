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

  it("does not leave placeholder href=\"#\" links in the shared footer", () => {
    const footerSource = readFileSync(
      path.join(repoRoot, "components/landing/footer.tsx"),
      "utf8"
    );
    const landingSource = readFileSync(path.join(repoRoot, "app/page.tsx"), "utf8");
    expect(footerSource).toContain("FOOTER_COLUMNS");
    expect(footerSource).not.toMatch(/href=["']#["']/);
    expect(landingSource).not.toMatch(/href=["']#["']/);
  });
});

const MARKETING_PAGES = ["about", "contact", "features", "pricing"] as const;
const SECONDARY_FOOTER_COPY =
  "From scattered ideas to clear, collaborative project plans.";

describe("shared main footer", () => {
  it("keeps the homepage main footer markup in one shared component", () => {
    const footerPath = path.join(repoRoot, "components/landing/footer.tsx");
    expect(existsSync(footerPath)).toBe(true);

    const footerSource = readFileSync(footerPath, "utf8");
    expect(footerSource).toContain("FOOTER_COLUMNS");
    expect(footerSource).toContain("FOOTER_SOCIAL_LINKS");
    expect(footerSource).toContain("Contact Us");
    expect(footerSource).toContain("BLUEPRINT");
    expect(footerSource).toContain(
      "From scattered ideas to crystal-clear project plans."
    );
    expect(footerSource).not.toContain(SECONDARY_FOOTER_COPY);
  });

  it("renders the shared main footer on the homepage and marketing shell", () => {
    const landingSource = readFileSync(path.join(repoRoot, "app/page.tsx"), "utf8");
    const shellSource = readFileSync(
      path.join(repoRoot, "components/landing/marketing-shell.tsx"),
      "utf8"
    );

    expect(landingSource).toContain("LandingFooter");
    expect(landingSource).not.toMatch(/<footer\b/);
    expect(shellSource).toContain("LandingFooter");
    expect(shellSource).not.toMatch(/<footer\b/);
    expect(shellSource).not.toContain(SECONDARY_FOOTER_COPY);
  });

  it("uses MarketingShell, and not a page-level footer, on public subpages", () => {
    for (const page of MARKETING_PAGES) {
      const source = readFileSync(
        path.join(repoRoot, "app", page, "page.tsx"),
        "utf8"
      );
      expect(source).toContain("MarketingShell");
      expect(source).not.toMatch(/<footer\b/);
      expect(source).not.toContain(SECONDARY_FOOTER_COPY);
    }
  });
});

describe("shared header and footer container alignment", () => {
  it("uses the same horizontal container in the landing nav as in the footer", () => {
    const navSource = readFileSync(
      path.join(repoRoot, "components/landing/nav.tsx"),
      "utf8"
    );
    const footerSource = readFileSync(
      path.join(repoRoot, "components/landing/footer.tsx"),
      "utf8"
    );

    // Same outer padding and the same centered max width as the footer.
    expect(footerSource).toContain("px-4 sm:px-6");
    expect(footerSource).toContain("max-w-[1200px] mx-auto");

    expect(navSource).toContain("px-4 sm:px-6");
    expect(navSource).toContain("max-w-[1200px] mx-auto");
    expect(navSource).not.toContain("px-3 sm:px-6");
  });
});

