"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDownIcon } from "@/components/icons/WonderIcons";
import type { FAQItem } from "@/types/content";

interface FaqAccordionProps {
  items: Array<Pick<FAQItem, "question" | "answer"> & { id?: string; confirmationStatus?: string }>;
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  return (
    <Accordion.Root type="single" collapsible className="space-y-3">
      {items.map((item, idx) => {
        const value = item.id || `faq-item-${idx}`;
        return (
          <Accordion.Item
            key={value}
            value={value}
            className="overflow-hidden rounded-2xl border border-[var(--wonder-ink)]/10 bg-white shadow-[var(--shadow-card)] transition-colors data-[state=open]:border-[var(--wonder-plum)]/30"
          >
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-[var(--wonder-ink)] transition-colors hover:bg-[var(--wonder-cream)]/60 sm:px-6 sm:py-5 sm:text-lg cursor-pointer">
                <span>{item.question}</span>
                <ChevronDownIcon className="h-5 w-5 shrink-0 text-[var(--wonder-plum)] transition-transform duration-200 group-data-[state=open]:rotate-180" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="border-t border-[var(--wonder-ink)]/8 bg-[var(--wonder-cream)]/40 px-5 py-4 text-[0.95rem] leading-relaxed text-[var(--wonder-ink)]/90 sm:px-6 sm:py-5">
              <p>{item.answer}</p>
            </Accordion.Content>
          </Accordion.Item>
        );
      })}
    </Accordion.Root>
  );
}
