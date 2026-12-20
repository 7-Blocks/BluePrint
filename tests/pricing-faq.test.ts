import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  PricingFaq,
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

  it("reports expanded state accurately from open indices", () => {
    const initialOpen: number[] = [];
    expect(isFaqItemExpanded(initialOpen, 0)).toBe(false);
    expect(isFaqItemExpanded(initialOpen, 2)).toBe(false);

    const afterOpen = toggleFaqIndex(initialOpen, 0);
    expect(isFaqItemExpanded(afterOpen, 0)).toBe(true);
    expect(isFaqItemExpanded(afterOpen, 1)).toBe(false);

    const afterSecondOpen = toggleFaqIndex(afterOpen, 2);
    expect(isFaqItemExpanded(afterSecondOpen, 0)).toBe(true);
    expect(isFaqItemExpanded(afterSecondOpen, 2)).toBe(true);

    const afterCollapse = toggleFaqIndex(afterSecondOpen, 0);
    expect(isFaqItemExpanded(afterCollapse, 0)).toBe(false);
    expect(isFaqItemExpanded(afterCollapse, 2)).toBe(true);
  });

  it("renders collapsed-by-default native disclosures with paired summaries and regions", () => {
    const html = renderToStaticMarkup(createElement(PricingFaq, { items: sampleFaqs }));

    const details = Array.from(html.matchAll(/<details\b([^>]*)>/g), (match) => match[1]);
    const summaries = Array.from(html.matchAll(/<summary\b([^>]*)>/g), (match) => match[1]);
    const regions = Array.from(html.matchAll(/<div\b([^>]*role="region"[^>]*)>/g), (match) => match[1]);

    expect(details).toHaveLength(sampleFaqs.length);
    expect(summaries).toHaveLength(sampleFaqs.length);
    expect(regions).toHaveLength(sampleFaqs.length);
    expect(html).toContain("motion-reduce:transition-none");
    expect(html).not.toContain("invisible");

    const getAttr = (attrs: string, name: string) => attrs.match(new RegExp(`\\b${name}="([^"]+)"`))?.[1];
    const triggerIds = new Set<string>();
    const panelIds = new Set<string>();

    sampleFaqs.forEach((faq, index) => {
      expect(html).toContain(faq.question);
      expect(html).toContain(faq.answer);

      const detailsWithoutQuotedAttrs = details[index].replace(/\b[\w-]+="[^"]*"/g, "");
      expect(detailsWithoutQuotedAttrs).not.toMatch(/\bopen\b/);
      expect(details[index]).not.toMatch(/\bname=/);
      expect(getAttr(details[index], "data-state")).toBe("closed");

      const triggerId = getAttr(summaries[index], "id");
      const regionId = getAttr(regions[index], "id");
      const labelledBy = getAttr(regions[index], "aria-labelledby");
      const ariaHidden = getAttr(regions[index], "aria-hidden");

      expect(triggerId).toBeTruthy();
      expect(regionId).toBeTruthy();
      expect(labelledBy).toBe(triggerId);
      expect(ariaHidden).toBeUndefined();

      triggerIds.add(triggerId!);
      panelIds.add(regionId!);
    });

    expect(triggerIds.size).toBe(sampleFaqs.length);
    expect(panelIds.size).toBe(sampleFaqs.length);
  });
});
