"use client";

import { useId, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { Plus } from "lucide-react";

const emptySubscribe = () => () => {};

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

export function isFaqItemExpanded(
  openIndices: number[],
  index: number,
  isHydrated: boolean,
): boolean {
  return !isHydrated || openIndices.includes(index);
}

export function PricingFaq({ items }: { items: FaqItem[] }) {
  const baseId = useId();
  const [openIndices, setOpenIndices] = useState<number[]>([]);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const nextIndex = getNextFaqIndex(index, event.key, items.length);
    if (nextIndex === null) return;

    event.preventDefault();
    triggerRefs.current[nextIndex]?.focus();
  };

  return (
    <div className="space-y-3">
      {items.map((faq, index) => {
        const isOpen = isFaqItemExpanded(openIndices, index, isHydrated);
        const triggerId = `${baseId}-trigger-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <div
            key={faq.question}
            data-state={isOpen ? "open" : "closed"}
            className={`rounded-[16px] border transition-colors duration-200 motion-reduce:transition-none ${
              isOpen
                ? "border-[#333] bg-surface-1"
                : "border-hairline-soft bg-transparent hover:border-hairline hover:bg-surface-1/60"
            }`}
          >
            <h3>
              <button
                ref={(el) => {
                  triggerRefs.current[index] = el;
                }}
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndices((prev) => toggleFaqIndex(prev, index))}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className={`group flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-medium text-ink transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset motion-reduce:transition-none sm:px-6 sm:py-5 ${
                  isOpen ? "rounded-t-[16px]" : "rounded-[16px]"
                }`}
              >
                <span className="min-w-0">{faq.question}</span>
                <span
                  aria-hidden="true"
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ease-out motion-reduce:transition-none ${
                    isOpen
                      ? "rotate-45 border-[#333] bg-surface-2 text-ink"
                      : "border-hairline bg-surface-1 text-ink-muted group-hover:border-[#333] group-hover:text-ink"
                  }`}
                >
                  <Plus size={15} strokeWidth={2} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows,opacity,visibility] duration-200 ease-out motion-reduce:transition-none ${
                isOpen ? "grid-rows-[1fr] opacity-100 visible" : "grid-rows-[0fr] opacity-0 invisible"
              }`}
            >
              <div className="overflow-hidden">
                <p className="border-t border-hairline px-5 pb-5 pt-4 text-[14px] leading-relaxed text-ink-muted sm:px-6">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
