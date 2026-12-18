"use client";

import { useState } from "react";
import { ExternalLink, Play, X } from "lucide-react";

interface SampleVertical {
  id: string;
  name: string;
  image: string;
  url: string;
}

const SAMPLE_VERTICALS: SampleVertical[] = [
  {
    id: "university",
    name: "University",
    image: "/samples/university.jpg",
    url: "https://zoomio.space/sample/university",
  },
  {
    id: "museum",
    name: "Museum",
    image: "/samples/museum.jpg",
    url: "https://zoomio.space/sample/museum",
  },
  {
    id: "hospital",
    name: "Hospital",
    image: "/samples/hospital.jpg",
    url: "https://zoomio.space/sample/hospital",
  },
  {
    id: "hotel",
    name: "Hotel",
    image: "/samples/hotel.jpg",
    url: "https://zoomio.space/sample/hotel",
  },
  {
    id: "mall",
    name: "Mall",
    image: "/samples/mall.jpg",
    url: "https://zoomio.space/sample/mall",
  },
  {
    id: "realestate",
    name: "Real estate",
    image: "/samples/realestate.jpg",
    url: "https://zoomio.space/sample/realestate",
  },
];

export default function SampleTours() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLive, setIsLive] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeVertical = SAMPLE_VERTICALS[activeIndex] ?? SAMPLE_VERTICALS[0];
  const imageFailed = Boolean(failedImages[activeVertical.id]);

  const selectTab = (index: number) => {
    setActiveIndex(index);
    setIsLive(false);
  };

  return (
    <section
      id="samples"
      aria-labelledby="samples-heading"
      className="scroll-mt-24 mx-auto max-w-6xl border-t border-[#2E4365]/25 px-4 pt-20 pb-16 sm:scroll-mt-28 sm:px-6 sm:pt-28 sm:pb-24 lg:pb-32"
    >
      <div className="max-w-2xl">
        <span className="mb-3 inline-block font-mono text-xs tracking-wider text-[#FF4D4D]">
          03 — SAMPLES
        </span>
        <h2
          id="samples-heading"
          className="text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl"
        >
          Try a sample tour
        </h2>
        <p className="mt-3 text-base text-[#94A3B8]">
          Open one and look around — drag to turn, click the arrows to move.
        </p>
      </div>

      {/* Wide showcase stage (4:3 on mobile for roomy controls, 16:9 on sm+) */}
      <div className="relative mt-8 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#2E4365]/40 bg-[#131E32] shadow-[0_24px_70px_rgba(0,0,0,0.5)] sm:mt-10 sm:aspect-video sm:rounded-3xl">
        {isLive ? (
          <>
            <iframe
              key={activeVertical.url}
              src={activeVertical.url}
              title={`${activeVertical.name} 360° sample tour`}
              className="h-full w-full border-0 bg-[#09101D]"
              allow="accelerometer; autoplay; fullscreen; gyroscope; xr-spatial-tracking"
              allowFullScreen
            />

            <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 sm:top-4 sm:right-4 sm:gap-2">
              <button
                type="button"
                onClick={() => setIsLive(false)}
                className="inline-flex items-center gap-1 rounded-full border border-[#2E4365]/60 bg-[#09101D]/85 px-2.5 py-1 text-[11px] font-medium text-[#F8FAFC] backdrop-blur-md transition-all duration-150 hover:border-[#2E4365] active:scale-[0.97] sm:gap-1.5 sm:px-3.5 sm:py-1.5 sm:text-xs"
              >
                <X className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                Exit
              </button>
              <a
                href={activeVertical.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-[#FF4D4D] px-2.5 py-1 text-[11px] font-semibold text-[#F8FAFC] shadow-[0_0_18px_rgba(255,77,77,0.35)] transition-all duration-150 hover:bg-[#ff5e5e] active:scale-[0.97] sm:gap-1.5 sm:px-3.5 sm:py-1.5 sm:text-xs"
              >
                Fullscreen
                <ExternalLink className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              </a>
            </div>
          </>
        ) : (
          <>
            {imageFailed ? (
              <div className="animate-zoomio-pan h-full w-full bg-gradient-to-br from-[#131E32] via-[#09101D] to-[#2E4365]/40" />
            ) : (
              <img
                key={activeVertical.image}
                src={activeVertical.image}
                alt={`${activeVertical.name} 360° sample tour`}
                onError={() =>
                  setFailedImages((prev) => ({
                    ...prev,
                    [activeVertical.id]: true,
                  }))
                }
                className="animate-zoomio-pan h-full w-full object-cover"
              />
            )}

            {/* Subtle dark vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09101D]/80 via-[#09101D]/25 to-[#09101D]/45"
            />

            {/* Top-left 360° LIVE SAMPLE badge */}
            <div className="pointer-events-none absolute top-4 left-4 z-10 inline-flex items-center gap-2 rounded-full border border-[#2E4365]/50 bg-[#09101D]/80 px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-[#F8FAFC] backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#FF4D4D] shadow-[0_0_10px_rgba(255,77,77,0.9)]" />
              360° LIVE SAMPLE
            </div>

            {/* Centered Enter 360° Tour CTA */}
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-4 text-center">
              <button
                type="button"
                onClick={() => setIsLive(true)}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#FF4D4D] px-6 py-3.5 text-sm font-semibold text-[#F8FAFC] shadow-[0_0_32px_rgba(255,77,77,0.45)] transition-all duration-150 ease-out hover:bg-[#ff5e5e] active:scale-[0.97]"
              >
                <Play className="h-4 w-4 fill-current" />
                Enter 360° Tour
              </button>
              <span className="mt-3 font-mono text-xs tracking-wider text-[#F8FAFC]/85">
                {activeVertical.name.toUpperCase()} • INTERACTIVE WALKTHROUGH
              </span>
            </div>
          </>
        )}
      </div>

      {/* Selectable pill tabs (2x3 grid on mobile, centered row on sm+) */}
      <div
        role="tablist"
        aria-label="Sample tour verticals"
        className="mt-5 grid grid-cols-2 gap-2 sm:mt-6 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-2.5"
      >
        {SAMPLE_VERTICALS.map((vertical, index) => {
          const isSelected = index === activeIndex;
          return (
            <button
              key={vertical.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => selectTab(index)}
              className={`inline-flex items-center justify-center gap-2 rounded-full border px-3 py-2 text-xs font-medium transition-all duration-150 ease-out active:scale-[0.97] sm:px-4 sm:text-sm ${
                isSelected
                  ? "border-[#FF4D4D] bg-[#131E32] text-[#F8FAFC] shadow-[0_0_20px_rgba(255,77,77,0.2)]"
                  : "border-[#2E4365]/35 bg-[#131E32]/50 text-[#94A3B8] hover:border-[#2E4365]/70 hover:text-[#F8FAFC]"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isSelected ? "bg-[#FF4D4D]" : "bg-[#2E4365]"
                }`}
              />
              {vertical.name}
            </button>
          );
        })}
      </div>
    </section>
  );
}
