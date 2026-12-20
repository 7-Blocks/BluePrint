import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  PricingFaq,
  getInitialOpenIndices,
  getNextFaqIndex,
  isFaqItemExpanded,
  toggleFaqIndex,
  type FaqItem,
} from "../components/landing/pricing-faq";

const sampleFaqs: FaqItem[] = [
  { question: "Question one?", answer: "Answer one." },
  { question: "Question two?", answer: "Answer two." },
  { question: "Question three?", answer: "Answer three." },
];

describe("PricingFaq accordion", () => {
  it("computes wrapped keyboard navigation targets", () => {
    expect(getNextFaqIndex(0, "ArrowDown", 3)).toBe(1);
    expect(getNextFaqIndex(2, "ArrowDown", 3)).toBe(0);
    expect(getNextFaqIndex(0, "ArrowUp", 3)).toBe(2);
    expect(getNextFaqIndex(2, "ArrowUp", 3)).toBe(1);
    expect(getNextFaqIndex(1, "Home", 3)).toBe(0);
    expect(getNextFaqIndex(1, "End", 3)).toBe(2);
    expect(getNextFaqIndex(1, "Enter", 3)).toBeNull();
    expect(getNextFaqIndex(0, "ArrowDown", 0)).toBeNull();
  });

  it("toggles FAQ item indices independently without mutating input", () => {
    const initial = [0];
    const opened = toggleFaqIndex(initial, 2);
    expect(opened).toEqual([0, 2]);
    expect(initial).toEqual([0]);

    const closed = toggleFaqIndex(opened, 0);
    expect(closed).toEqual([2]);
  });

  it("starts with all FAQ items open so server and initial client state match", () => {
    const initialOpen = getInitialOpenIndices(sampleFaqs.length);
    expect(initialOpen).toEqual([0, 1, 2]);
    expect(getInitialOpenIndices(0)).toEqual([]);
    expect(isFaqItemExpanded(initialOpen, 0)).toBe(true);
    expect(isFaqItemExpanded(initialOpen, 2)).toBe(true);

    const afterCollapse = toggleFaqIndex(initialOpen, 0);
    expect(isFaqItemExpanded(afterCollapse, 0)).toBe(false);
    expect(isFaqItemExpanded(afterCollapse, 1)).toBe(true);
  });

  it("renders accessible answers visible in server HTML with reduced-motion classes", () => {
    const html = renderToStaticMarkup(createElement(PricingFaq, { items: sampleFaqs }));

    expect(html.match(/aria-expanded="true"/g)).toHaveLength(3);
    expect(html.match(/role="region"/g)).toHaveLength(3);
    expect(html.match(/aria-hidden="false"/g)).toHaveLength(3);
    expect(html).toContain("grid-rows-[1fr]");
    expect(html).not.toContain("grid-rows-[0fr]");
    expect(html).not.toContain("invisible");
    expect(html).toContain("motion-reduce:transition-none");
    expect(html).toContain("Question one?");
    expect(html).toContain("Answer one.");
    expect(html).toMatch(/id="([^"]+)"[^>]*aria-controls="([^"]+)"[^>]*>[\s\S]*?id="\2"[^>]*role="region"[^>]*aria-labelledby="\1"/);
  });
});
