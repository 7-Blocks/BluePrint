"use client";

import { useId, useRef, useState, type KeyboardEvent, type SyntheticEvent } from "react";
import { Plus } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
}

export function getNextFaqIndex(currentIndex: number, key: string, total: number): number | null {
  if (total <= 0) return null;

  switch (key) {
    case "ArrowDown":
      return (currentIndex + 1) % total;
    case "ArrowUp":
      return (currentIndex - 1 + total) % total;
    case "Home":
      return 0;
    case "End":
      return total - 1;
    default:
      return null;
  }
}

export function toggleFaqIndex(openIndices: number[], index: number): number[] {
  return openIndices.includes(index)
    ? openIndices.filter((item) => item !== index)
    : [...openIndices, index];
}

export function isFaqItemExpanded(openIndices: number[], index: number): boolean {
  return openIndices.includes(index);
}

export function PricingFaq({ items }: { items: FaqItem[] }) {
  const baseId = useId();
  const [openIndices, setOpenIndices] = useState<number[]>([]);
  const triggerRefs = useRef<(HTMLElement | null)[]>([]);

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>, index: number) => {
    const nextIndex = getNextFaqIndex(index, event.key, items.length);
    if (nextIndex === null) return;

    event.preventDefault();
    triggerRefs.current[nextIndex]?.focus();
  };

  const handleToggle = (event: SyntheticEvent<HTMLDetailsElement>, index: number) => {
    const nextOpen = event.currentTarget.open;
    setOpenIndices((prev) =>
      isFaqItemExpanded(prev, index) === nextOpen ? prev : toggleFaqIndex(prev, index),
    );
  };

  return (
    <div className="space-y-3">
      {items.map((faq, index) => {
        const isOpen = isFaqItemExpanded(openIndices, index);
        const triggerId = `${baseId}-trigger-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <details
            key={faq.question}
            data-state={isOpen ? "open" : "closed"}
            onToggle={(event) => handleToggle(event, index)}
            className="group/faq rounded-[16px] border border-hairline-soft bg-transparent transition-colors duration-200 hover:border-hairline hover:bg-surface-1/60 open:border-[#333] open:bg-surface-1 open:hover:border-[#333] open:hover:bg-surface-1 motion-reduce:transition-none"
          >
            <summary
              ref={(el) => {
                triggerRefs.current[index] = el;
              }}
              id={triggerId}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className="group/trigger flex w-full cursor-pointer list-none items-center justify-between gap-4 rounded-[16px] px-5 py-4 text-left text-[15px] font-medium text-ink transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset group-open/faq:rounded-b-none motion-reduce:transition-none sm:px-6 sm:py-5 [&::-webkit-details-marker]:hidden"
            >
              <span className="min-w-0">{faq.question}</span>
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-hairline bg-surface-1 text-ink-muted transition-all duration-200 ease-out group-hover/trigger:border-[#333] group-hover/trigger:text-ink group-open/faq:rotate-45 group-open/faq:border-[#333] group-open/faq:bg-surface-2 group-open/faq:text-ink motion-reduce:transition-none"
              >
                <Plus size={15} strokeWidth={2} />
              </span>
            </summary>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className="border-t border-hairline px-5 pb-5 pt-4 sm:px-6"
            >
              <p className="text-[14px] leading-relaxed text-ink-muted">
                {faq.answer}
              </p>
            </div>
          </details>
        );
      })}
    </div>
  );
}
