"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowRight, Play } from "lucide-react";
import Aurora from "@/components/Aurora";
import HeroCampusScene from "@/components/three/HeroCampusScene";

const ROTATING_PLACES = ["campus", "hotel", "mall", "property"] as const;
const HEADLINE_WORDS = ["Let", "anyone", "walk", "through", "your"] as const;

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [auroraInView, setAuroraInView] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = headlineRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-hero-word]"),
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.045,
          ease: "power3.out",
        }
      );
    }, headlineRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setAuroraInView(entry.isIntersecting),
      { rootMargin: "100px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_PLACES.length);
    }, 2800);

    return () => window.clearInterval(interval);
  }, []);

  const currentPlace = ROTATING_PLACES[wordIndex];

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#09101D] pt-24 pb-12 sm:pt-28 sm:pb-16"
    >
      {/* Subtle midnight-navy & cool-steel Aurora backdrop (no purple) */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        aria-hidden="true"
      >
        <Aurora
          colorStops={["#09101D", "#131E32", "#2E4365"]}
          opacity={0.42}
          amplitude={0.85}
          blend={0.65}
          speed={0.45}
          layers={2}
          mouseInteraction={false}
          paused={!auroraInView}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#09101D]/20 via-transparent to-[#09101D]" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12">
        {/* Left 50%: Copy & CTAs */}
        <div className="flex flex-col items-start">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#2E4365]/35 bg-[#131E32]/80 px-3.5 py-1.5 font-mono text-xs tracking-wider text-[#94A3B8] backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D4D] shadow-[0_0_8px_rgba(255,77,77,0.8)]" />
            360° VIRTUAL TOUR STUDIO
          </span>

          <h1
            id="hero-heading"
            className="text-4xl font-semibold leading-[1.1] tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-[3.35rem]"
          >
            <span ref={headlineRef} className="inline">
              {HEADLINE_WORDS.map((word) => (
                <span
                  key={word}
                  data-hero-word
                  className="mr-[0.26em] inline-block text-[#F8FAFC]"
                >
                  {word}
                </span>
              ))}
            </span>
            <span className="inline-block min-w-[7ch] text-[#FF4D4D] transition-opacity duration-200 ease-out">
              {currentPlace}.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            Turn 360° photos into an interactive tour people can explore from
            any phone or computer. No app to install.
          </p>

          <div className="mt-7 flex w-full flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <Link
              href="#how-it-works"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF4D4D] px-6 py-3 text-sm font-semibold text-[#F8FAFC] shadow-[0_0_24px_rgba(255,77,77,0.32)] transition-all duration-150 ease-out hover:bg-[#ff5e5e] active:scale-[0.97] sm:w-auto"
            >
              Create a virtual tour
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="#samples"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#2E4365]/45 bg-[#131E32]/70 px-6 py-3 text-sm font-medium text-[#F8FAFC] backdrop-blur-md transition-all duration-150 ease-out hover:border-[#2E4365] hover:bg-[#131E32] active:scale-[0.97] sm:w-auto"
            >
              <Play className="h-3.5 w-3.5 fill-current text-[#FF4D4D]" />
              View a sample tour
            </Link>
          </div>

          <p className="mt-5 font-mono text-[11px] tracking-wider text-[#94A3B8]/90 sm:mt-6 sm:text-xs">
            NO APP • NO LOGIN • JUST A LINK
          </p>
        </div>

        {/* Right 50%: Seamless Interactive 3D Stage */}
        <div className="relative flex flex-col items-end">
          <div className="relative h-[260px] w-full sm:h-[430px] lg:h-[500px]">
            <HeroCampusScene />
          </div>

          <div className="pointer-events-none mt-2.5 hidden rounded-full border border-[#2E4365]/40 bg-[#09101D]/85 px-3 py-1 font-mono text-[11px] tracking-wider text-[#94A3B8] backdrop-blur-md md:inline-block">
            DRAG TO ORBIT • 360° STUDIO
          </div>
        </div>
      </div>
    </section>
  );
}
