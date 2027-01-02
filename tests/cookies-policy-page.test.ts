import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import React from "react";
import CookiesPolicyPage from "../app/cookies-policy/page";

describe("Cookies policy page composition", () => {
  it("renders the shared landing nav and footer around the cookies policy content", () => {
    const html = renderToStaticMarkup(React.createElement(CookiesPolicyPage));

    // shared landing nav
    expect(html).toContain('aria-label="Primary"');
    expect(html).toContain("Sign in");

    // cookies policy content
    expect(html).toContain("Cookies Policy");
    expect(html).toContain("How We Use Cookies");

    // shared landing footer
    expect(html).toContain("© 2027 7Blocks. All rights reserved.");
    expect(html).toContain(">BLUEPRINT<");
  });
});
