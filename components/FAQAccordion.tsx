"use client";

import { useState } from "react";

type FAQ = { q: string; a: string };

const DEFAULT_FAQS: FAQ[] = [
  {
    q: "How fast can Brandbird start a project?",
    a: "Most projects kick off within a few days of scope confirmation. Starter websites can be delivered in as little as one to two weeks.",
  },
  {
    q: "Do you work with businesses outside Nepal?",
    a: "Yes. While Brandbird is built with a Nepal-first focus, we work with businesses anywhere that want fast, clear digital execution.",
  },
  {
    q: "What if I only need branding, not a full website?",
    a: "That's fine — services and packages are modular. Start with brand identity, marketing, or a website, and add on later.",
  },
  {
    q: "How do we communicate during the project?",
    a: "Mainly over WhatsApp for speed and clarity, with structured updates at each milestone.",
  },
];

export default function FAQAccordion({ faqs = DEFAULT_FAQS }: { faqs?: FAQ[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-ink/10 rounded-4xl glass shadow-glass">
      {faqs.map((faq, i) => {
        const isOpen = openIndex === i;
        return (
          <div key={faq.q} className="px-6 md:px-8">
            <button
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
              onClick={() => setOpenIndex(isOpen ? null : i)}
              aria-expanded={isOpen}
            >
              <span className="font-display text-base font-medium text-ink md:text-lg">
                {faq.q}
              </span>
              <span
                className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-red/10 text-red transition-transform duration-300 ${
                  isOpen ? "rotate-45" : ""
                }`}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </span>
            </button>
            <div
              className={`grid overflow-hidden transition-all duration-400 ease-out ${
                isOpen ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <p className="overflow-hidden text-sm leading-relaxed text-muted">
                {faq.a}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
