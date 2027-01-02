import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import React from "react";
import CareersPage from "../app/careers/page";
import { FOOTER_COLUMNS } from "../lib/landing-footer";

describe("Careers page composition", () => {
  const html = renderToStaticMarkup(React.createElement(CareersPage));

  it("renders the shared landing nav and footer around the careers content", () => {
    expect(html).toContain('aria-label="Primary"');
    expect(html).toContain("Sign in");
    expect(html).toContain("© 2027 7Blocks. All rights reserved.");
    expect(html).toContain(">BLUEPRINT<");
  });

  it("states that there are no open positions right now", () => {
    expect(html).toContain("Build the Future with Blueprint");
    expect(html).toContain("No Open Positions Right Now");
    expect(html).toContain("check back later");
  });

  it("offers a CV submission mailto CTA and no application form", () => {
    expect(html).toContain("Interested in Working with Us?");
    expect(html).toContain("Send Your CV");
    expect(html).toContain(
      'href="mailto:careers@7block.in?subject=Career%20Opportunity%20-%20%5BYour%20Name%5D"'
    );
    expect(html).not.toMatch(/<form\b/);
  });
});

describe("Careers navigation", () => {
  it("links to /careers from the shared footer", () => {
    const careers = FOOTER_COLUMNS.flatMap((column) => column.links).find(
      (item) => item.label === "Careers"
    );

    expect(careers?.href).toBe("/careers");
    expect(careers?.comingSoon).toBeUndefined();
  });
});
