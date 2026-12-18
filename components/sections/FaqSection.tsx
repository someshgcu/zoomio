"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: "What is Zoomio?",
    answer:
      "Zoomio is a studio for building interactive 360° virtual tours — for campuses, museums, hospitals, hotels, malls and properties. You add panoramic photos, connect the places with arrows and info points, and publish a link anyone can open.",
  },
  {
    question: "Do visitors need an app or account?",
    answer:
      "No. Tours open directly in any mobile or desktop browser via a single link.",
  },
  {
    question: "Do I need a 360° camera?",
    answer:
      "No. You can upload photos from a 360° camera or capture panoramas directly with your smartphone in the app.",
  },
  {
    question: "What can I add inside a tour?",
    answer:
      "Directional arrows, interactive info points, floor/site maps, audio narration, an AI tour guide, and 'Book a visit' enquiry buttons.",
  },
  {
    question: "Can the tour work without internet?",
    answer:
      "Yes. You can download a standalone offline copy of your tour to present anywhere without Wi-Fi.",
  },
  {
    question: "How do I know if people are viewing my tour?",
    answer:
      "Zoomio includes a built-in analytics dashboard tracking total views, time spent in each space, and incoming visitor enquiries.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="mx-auto max-w-6xl border-t border-[#2E4365]/25 px-4 py-16 sm:px-6 sm:py-24 lg:py-32"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left column */}
        <div className="lg:col-span-4">
          <span className="mb-3 inline-block font-mono text-xs tracking-wider text-[#FF4D4D]">
            04 — FAQ
          </span>
          <h2
            id="faq-heading"
            className="text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl"
          >
            Questions
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
            Everything you need to know about capturing, building, and sharing
            a 360° tour with Zoomio.
          </p>
        </div>

        {/* Right column: Smooth animated accordion */}
        <div className="space-y-3 lg:col-span-8">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div
                key={item.question}
                className={`rounded-2xl border transition-colors duration-200 ease-out ${
                  isOpen
                    ? "border-[#2E4365]/55 bg-[#131E32]"
                    : "border-[#2E4365]/25 bg-[#131E32]/50 hover:border-[#2E4365]/45"
                }`}
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="text-base font-medium text-[#F8FAFC] sm:text-lg">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#2E4365]/40 bg-[#09101D]/60 transition-transform duration-200 ease-out ${
                      isOpen ? "rotate-45 text-[#FF4D4D]" : "text-[#94A3B8]"
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-[#94A3B8] sm:px-6 sm:pb-6 sm:text-base">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
