"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Check,
  Code2,
  Compass,
  Copy,
  FolderPlus,
  MapPin,
  QrCode,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface StepItem {
  number: string;
  title: string;
  description: string;
  tag: string;
}

const STEPS: StepItem[] = [
  {
    number: "01",
    title: "Create a project",
    description: "Sign in and name your tour.",
    tag: "WORKSPACE READY",
  },
  {
    number: "02",
    title: "Add your 360° photos",
    description: "Upload them or capture with your phone.",
    tag: "CAMERA OR PHONE",
  },
  {
    number: "03",
    title: "Connect the places",
    description: "Drop arrows and info points in the studio.",
    tag: "SPATIAL LINKS",
  },
  {
    number: "04",
    title: "Publish & share",
    description: "Send the link or embed it on your site.",
    tag: "ZERO INSTALLS",
  },
];

const BACKDROP_SRC = "/samples/university.jpg";

interface RoomHotspot {
  id: string;
  label: string;
  detail: string;
  x: string;
  y: string;
  mapX: string;
  mapY: string;
}

const ROOM_HOTSPOTS: RoomHotspot[] = [
  {
    id: "atrium",
    label: "Main Atrium →",
    detail: "Central reception & welcome desk",
    x: "26%",
    y: "64%",
    mapX: "25%",
    mapY: "68%",
  },
  {
    id: "east-wing",
    label: "East Wing →",
    detail: "2nd floor walkway & study pods",
    x: "68%",
    y: "46%",
    mapX: "72%",
    mapY: "34%",
  },
  {
    id: "auditorium",
    label: "Auditorium →",
    detail: "420-seat lecture hall entrance",
    x: "50%",
    y: "72%",
    mapX: "52%",
    mapY: "76%",
  },
];

function BackdropImage({ className = "" }: { className?: string }) {
  return (
    <img
      src={BACKDROP_SRC}
      alt="Northgate Campus 360° atrium"
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

function StepOneStage({ active }: { active: boolean }) {
  const fullTitle = "Northgate Campus Tour";
  const [typedLength, setTypedLength] = useState(fullTitle.length);

  useEffect(() => {
    if (!active) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setTypedLength(fullTitle.length);
      return;
    }

    setTypedLength(0);
    const interval = window.setInterval(() => {
      setTypedLength((prev) => (prev < fullTitle.length ? prev + 1 : prev));
    }, 60);

    return () => window.clearInterval(interval);
  }, [active]);

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6 sm:p-8">
      <div className="absolute inset-0">
        <BackdropImage className="scale-105 opacity-45 blur-sm" />
        <div className="absolute inset-0 bg-[#09101D]/60" />
      </div>

      <div className="relative z-10 w-full max-w-md rounded-2xl border border-[#2E4365]/55 bg-[#131E32]/90 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.55)] backdrop-blur-md">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 font-mono text-xs text-[#94A3B8]">
            <FolderPlus className="h-4 w-4 text-[#FF4D4D]" />
            NEW TOUR PROJECT
          </span>
          <span className="rounded-full border border-[#2E4365]/45 bg-[#09101D] px-2.5 py-0.5 font-mono text-[10px] text-[#94A3B8]">
            STEP 01
          </span>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <span className="block font-mono text-[10px] tracking-wider text-[#94A3B8]">
              PROJECT NAME
            </span>
            <div className="mt-1.5 flex items-center justify-between rounded-xl border border-[#2E4365]/55 bg-[#09101D] px-3.5 py-2.5 text-sm font-medium text-[#F8FAFC]">
              <span>
                {fullTitle.slice(0, typedLength)}
                <span className="ml-0.5 inline-block h-4 w-[2px] animate-pulse bg-[#FF4D4D] align-middle" />
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="block font-mono text-[10px] tracking-wider text-[#94A3B8]">
                CATEGORY
              </span>
              <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-[#FF4D4D]/45 bg-[#09101D] px-3 py-1 text-xs font-medium text-[#F8FAFC]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D4D]" />
                University
              </span>
            </div>
            <span className="font-mono text-[11px] text-[#94A3B8]">
              READY TO CAPTURE
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function StepTwoStage({ active }: { active: boolean }) {
  const [degrees, setDegrees] = useState(108);
  const phoneRef = useRef<HTMLDivElement>(null);
  const feedRef = useRef<HTMLDivElement>(null);
  const sweepLineRef = useRef<HTMLDivElement>(null);
  const stripFillRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const coneRef = useRef<SVGSVGElement>(null);

  const radius = 15;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    if (!active) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;
    let startTime: number | null = null;
    let lastLabelUpdate = 0;
    const cycleMs = 6000; // crisp 6-second full sweep

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = (now - startTime) % cycleMs;
      const t = elapsed / cycleMs; // 0..1

      // Smooth ping-pong sweep (-1 to +1) so phone glides left-to-right and back
      const wave = -Math.cos(t * Math.PI * 2); // -1 .. +1
      const deg = Math.round(t * 360) % 360;

      if (phoneRef.current) {
        const tx = wave * 42; // px across the room
        const rz = wave * 4.5; // natural wrist tilt
        phoneRef.current.style.transform = `translate3d(${tx}px, 0, 0) rotate(${rz}deg)`;
      }

      if (coneRef.current) {
        coneRef.current.style.transform = `translate3d(${wave * 32}px, 0, 0) rotate(${wave * 3.5}deg)`;
      }

      if (feedRef.current) {
        // Parallax inside viewfinder matched to phone sweep direction
        feedRef.current.style.transform = `scale(1.14) translate3d(${-wave * 6}%, 0, 0)`;
      }

      if (sweepLineRef.current) {
        sweepLineRef.current.style.left = `${t * 100}%`;
      }

      if (stripFillRef.current) {
        stripFillRef.current.style.width = `${Math.max(8, t * 100)}%`;
      }

      if (ringRef.current) {
        ringRef.current.style.strokeDashoffset = `${circumference * (1 - t)}`;
      }

      if (now - lastLabelUpdate > 80) {
        lastLabelUpdate = now;
        setDegrees(deg);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [active, circumference]);

  return (
    <div className="relative flex h-full w-full items-end justify-center overflow-hidden px-5 pt-14 pb-6 sm:px-7">
      {/* Wide, crisp real-world room clearly visible all around the phone */}
      <div className="absolute inset-0 overflow-hidden">
        <BackdropImage className="scale-105 brightness-95" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#09101D]/75 via-[#09101D]/10 to-[#09101D]/45"
        />
      </div>

      {/* Subtle 360° spatial scan frustum radiating from phone into the room */}
      <svg
        ref={coneRef}
        aria-hidden="true"
        viewBox="0 0 400 300"
        className="pointer-events-none absolute inset-0 z-[5] h-full w-full opacity-55 will-change-transform"
        preserveAspectRatio="none"
      >
        <polygon points="200,210 35,40 365,40" fill="url(#scanCone)" />
        <line
          x1="200"
          y1="210"
          x2="35"
          y2="40"
          stroke="#FF4D4D"
          strokeOpacity="0.45"
          strokeDasharray="4 4"
        />
        <line
          x1="200"
          y1="210"
          x2="365"
          y2="40"
          stroke="#FF4D4D"
          strokeOpacity="0.45"
          strokeDasharray="4 4"
        />
        <defs>
          <linearGradient id="scanCone" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#FF4D4D" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#FF4D4D" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Top-left context badge */}
      <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-2 rounded-full border border-[#2E4365]/55 bg-[#09101D]/80 px-3 py-1 font-mono text-[11px] text-[#F8FAFC] backdrop-blur-md">
        <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF4D4D]" />
        SCANNING SPACE • {String(degrees).padStart(3, "0")}°
      </div>

      {/* Compact smartphone sweeping smoothly at 60fps across the room */}
      <div
        ref={phoneRef}
        className="relative z-10 flex h-[215px] w-[136px] flex-col overflow-hidden rounded-[1.5rem] border-[2.5px] border-[#2E4365]/85 bg-[#09101D] p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.85)] will-change-transform sm:h-[285px] sm:w-[178px] sm:rounded-[1.85rem] sm:border-[3px] sm:p-2 lg:h-[310px] lg:w-[192px]"
      >
        {/* Live camera viewfinder showing bright room feed */}
        <div className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-[1.35rem] border border-[#2E4365]/40 bg-[#09101D]">
          <div
            ref={feedRef}
            className="absolute inset-0 overflow-hidden will-change-transform"
          >
            <BackdropImage className="brightness-110 contrast-105" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#09101D]/55 via-transparent to-[#09101D]/80" />
          </div>

          {/* Horizon alignment guide line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 border-t border-dashed border-[#F8FAFC]/50"
          />

          {/* Scanning sweep line */}
          <div
            ref={sweepLineRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-px bg-gradient-to-b from-transparent via-[#FF4D4D]/90 to-transparent shadow-[0_0_12px_rgba(255,77,77,0.9)]"
          />

          {/* Top phone HUD */}
          <div className="relative z-10 flex items-center justify-between px-2.5 pt-2.5">
            <span className="inline-flex items-center gap-1 rounded-full border border-[#2E4365]/55 bg-[#09101D]/80 px-2 py-0.5 font-mono text-[9px] text-[#F8FAFC] backdrop-blur-md">
              <Compass className="h-2.5 w-2.5 text-[#FF4D4D]" />
              {String(degrees).padStart(3, "0")}°
            </span>
            <span className="rounded-full bg-[#09101D]/80 px-1.5 py-0.5 font-mono text-[8px] tracking-wider text-[#F8FAFC] backdrop-blur-md">
              360° PANO
            </span>
          </div>

          {/* Center alignment reticle + target dot */}
          <div className="pointer-events-none relative z-10 flex items-center justify-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F8FAFC]/65 bg-[#09101D]/20 backdrop-blur-[1px]">
              <span className="h-2 w-2 rounded-full bg-[#FF4D4D] shadow-[0_0_12px_rgba(255,77,77,1)]" />
            </div>
          </div>

          {/* Bottom stitched panorama strip + capture ring */}
          <div className="relative z-10 space-y-2 px-2.5 pb-2.5">
            <div className="overflow-hidden rounded-md border border-[#2E4365]/60 bg-[#09101D]/85 p-0.5 backdrop-blur-md">
              <div className="relative h-4 w-full overflow-hidden rounded-sm">
                <BackdropImage className="opacity-45" />
                <div
                  ref={stripFillRef}
                  className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-[#FF4D4D]"
                  style={{ width: "25%" }}
                >
                  <BackdropImage className="brightness-110" />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] text-[#F8FAFC]/90">
                CAPTURING
              </span>
              <div className="relative flex h-7 w-7 items-center justify-center">
                <svg className="h-7 w-7 -rotate-90" viewBox="0 0 40 40">
                  <circle
                    cx="20"
                    cy="20"
                    r={radius}
                    fill="none"
                    stroke="rgba(46,67,101,0.55)"
                    strokeWidth="3.5"
                  />
                  <circle
                    ref={ringRef}
                    cx="20"
                    cy="20"
                    r={radius}
                    fill="none"
                    stroke="#FF4D4D"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference * 0.75}
                  />
                </svg>
                <span className="absolute h-1.5 w-1.5 rounded-full bg-[#F8FAFC]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StepThreeStage() {
  const [selectedId, setSelectedId] = useState<string>(ROOM_HOTSPOTS[0].id);
  const activeSpot =
    ROOM_HOTSPOTS.find((s) => s.id === selectedId) ?? ROOM_HOTSPOTS[0];

  return (
    <div className="relative h-full w-full overflow-hidden">
      <BackdropImage />
      <div className="absolute inset-0 bg-gradient-to-t from-[#09101D]/80 via-[#09101D]/15 to-[#09101D]/45" />

      {/* Top-left editor label */}
      <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-2 rounded-full border border-[#2E4365]/55 bg-[#09101D]/85 px-3 py-1 font-mono text-[11px] text-[#F8FAFC] backdrop-blur-md">
        <MapPin className="h-3.5 w-3.5 text-[#FF4D4D]" />
        SPATIAL LINK EDITOR
      </div>

      {/* 3 interactive pulsing hotspots on floor/doorways */}
      {ROOM_HOTSPOTS.map((spot) => {
        const isActive = spot.id === selectedId;
        return (
          <button
            key={spot.id}
            type="button"
            onClick={() => setSelectedId(spot.id)}
            style={{ left: spot.x, top: spot.y }}
            className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-all duration-150 ease-out active:scale-[0.96] sm:gap-2 sm:px-3 sm:py-1.5 sm:text-xs ${
              isActive
                ? "border-[#FF4D4D] bg-[#FF4D4D] text-[#F8FAFC] shadow-[0_0_24px_rgba(255,77,77,0.75)]"
                : "border-[#2E4365]/65 bg-[#131E32]/85 text-[#F8FAFC] backdrop-blur-md hover:border-[#FF4D4D]/65"
            }`}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F8FAFC] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F8FAFC]" />
            </span>
            {spot.label}
          </button>
        );
      })}

      {/* Bottom frosted-glass info card + mini floorplan corner */}
      <div className="absolute right-4 bottom-4 left-4 z-10 flex items-end justify-between gap-3">
        <div className="max-w-xs rounded-2xl border border-[#2E4365]/55 bg-[#131E32]/85 px-4 py-3 backdrop-blur-md">
          <p className="font-mono text-[10px] tracking-wider text-[#FF4D4D]">
            LINKED DESTINATION
          </p>
          <p className="mt-0.5 text-sm font-semibold text-[#F8FAFC]">
            {activeSpot.label.replace(" →", "")}
          </p>
          <p className="mt-0.5 text-xs text-[#94A3B8]">{activeSpot.detail}</p>
        </div>

        {/* Mini floorplan indicator */}
        <div className="relative hidden h-20 w-24 shrink-0 rounded-xl border border-[#2E4365]/55 bg-[#09101D]/85 p-2 backdrop-blur-md sm:block">
          <span className="font-mono text-[9px] text-[#94A3B8]">MAP</span>
          {ROOM_HOTSPOTS.map((spot) => (
            <span
              key={spot.id}
              style={{ left: spot.mapX, top: spot.mapY }}
              className={`absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full ${
                spot.id === selectedId
                  ? "bg-[#FF4D4D] shadow-[0_0_8px_rgba(255,77,77,0.9)]"
                  : "bg-[#2E4365]"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function StepFourStage() {
  const [copied, setCopied] = useState<"link" | "embed" | null>(null);
  const shareUrl = "https://zoomio.space/t/northgate-campus";
  const embedCode = `<iframe src="${shareUrl}" width="100%" height="560" allowfullscreen></iframe>`;

  const copyText = (type: "link" | "embed", value: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopied(type);
    window.setTimeout(() => setCopied(null), 1800);
  };

  return (
    <div className="flex h-full flex-col justify-between gap-4 p-5 sm:p-6">
      {/* Top half: Mini browser-frame preview of the published tour */}
      <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-[#2E4365]/50 bg-[#09101D]">
        <div className="flex items-center justify-between border-b border-[#2E4365]/35 bg-[#131E32] px-3.5 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#2E4365]" />
            <span className="h-2 w-2 rounded-full bg-[#2E4365]" />
            <span className="h-2 w-2 rounded-full bg-[#2E4365]" />
          </div>
          <span className="truncate font-mono text-[10px] text-[#94A3B8]">
            zoomio.space/t/northgate-campus
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF4D4D]/45 bg-[#09101D] px-2 py-0.5 font-mono text-[9px] text-[#F8FAFC]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF4D4D]" />
            LIVE
          </span>
        </div>

        <div className="relative flex-1 overflow-hidden">
          <BackdropImage />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09101D]/75 via-transparent to-transparent" />
          <span className="absolute bottom-2.5 left-3 rounded-full border border-[#2E4365]/55 bg-[#09101D]/85 px-2.5 py-1 font-mono text-[10px] text-[#F8FAFC] backdrop-blur-md">
            Northgate Campus • 360° Ready
          </span>
        </div>
      </div>

      {/* Bottom half: Share URL, QR code icon, and one-click embed snippet */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#2E4365]/40 bg-[#09101D]/90 p-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#2E4365]/45 bg-[#131E32] text-[#F8FAFC]">
              <QrCode className="h-4 w-4 text-[#FF4D4D]" />
            </span>
            <span className="truncate font-mono text-xs text-[#F8FAFC]">
              {shareUrl}
            </span>
          </div>
          <button
            type="button"
            onClick={() => copyText("link", shareUrl)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#FF4D4D] px-3 py-1.5 text-xs font-semibold text-[#F8FAFC] transition-transform duration-150 active:scale-[0.96]"
          >
            {copied === "link" ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy
              </>
            )}
          </button>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#2E4365]/35 bg-[#09101D]/90 px-3.5 py-2.5">
          <div className="flex min-w-0 items-center gap-2">
            <Code2 className="h-3.5 w-3.5 shrink-0 text-[#94A3B8]" />
            <span className="truncate font-mono text-[11px] text-[#94A3B8]">
              {embedCode}
            </span>
          </div>
          <button
            type="button"
            onClick={() => copyText("embed", embedCode)}
            className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-[#F8FAFC] hover:text-[#FF4D4D]"
          >
            {copied === "embed" ? "Copied!" : "Copy embed"}
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      stepRefs.current.forEach((el, index) => {
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 58%",
          end: "bottom 42%",
          onEnter: () => setActiveStep(index),
          onEnterBack: () => setActiveStep(index),
        });
      });

      ScrollTrigger.refresh();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="mx-auto max-w-6xl border-t border-[#2E4365]/25 px-4 py-16 sm:px-6 sm:py-24 lg:py-32"
    >
      <div className="mb-10 max-w-2xl sm:mb-14">
        <span className="mb-3 inline-block font-mono text-xs tracking-wider text-[#FF4D4D]">
          01 — HOW IT WORKS
        </span>
        <h2
          id="how-it-works-heading"
          className="text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl"
        >
          From photos to a live tour in four steps
        </h2>
      </div>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left column: 4 narrative steps (includes inline visual on mobile < lg) */}
        <div className="space-y-6 lg:col-span-6 lg:space-y-16 lg:pb-24">
          {STEPS.map((step, index) => {
            const isActive = activeStep === index;
            return (
              <div
                key={step.number}
                ref={(node) => {
                  stepRefs.current[index] = node;
                }}
                onClick={() => setActiveStep(index)}
                className={`group relative cursor-pointer rounded-2xl border p-5 transition-all duration-200 ease-out sm:min-h-[200px] sm:p-8 ${
                  isActive
                    ? "border-[#2E4365]/50 bg-[#131E32] shadow-[0_16px_40px_rgba(0,0,0,0.35)]"
                    : "border-[#2E4365]/20 bg-[#131E32]/40 opacity-90 hover:border-[#2E4365]/35 lg:opacity-70 lg:hover:opacity-95"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-5 bottom-5 left-0 w-[3px] rounded-r-full bg-[#FF4D4D] transition-all duration-200 ease-out sm:top-6 sm:bottom-6 ${
                    isActive ? "scale-y-100 opacity-100" : "scale-y-50 opacity-0"
                  }`}
                />

                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-sm font-medium tracking-wider ${
                      isActive ? "text-[#FF4D4D]" : "text-[#94A3B8]"
                    }`}
                  >
                    {step.number}
                  </span>
                  <span className="rounded-full border border-[#2E4365]/30 bg-[#09101D]/60 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-[#94A3B8]">
                    {step.tag}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-semibold tracking-tight text-[#F8FAFC] sm:mt-5 sm:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8] sm:mt-2.5 sm:text-base">
                  {step.description}
                </p>

                {/* Inline visual preview for mobile & tablet (< 1024px) */}
                <div className="mt-5 h-[290px] w-full overflow-hidden rounded-2xl border border-[#2E4365]/40 bg-[#09101D] sm:h-[340px] lg:hidden">
                  {index === 0 && <StepOneStage active />}
                  {index === 1 && <StepTwoStage active />}
                  {index === 2 && <StepThreeStage />}
                  {index === 3 && <StepFourStage />}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right column: Sticky evolving architectural stage on desktop (lg+) */}
        <div className="hidden lg:sticky lg:top-[15vh] lg:col-span-6 lg:block">
          <div className="relative h-[520px] w-full overflow-hidden rounded-3xl border border-[#2E4365]/40 bg-[#131E32]/85 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
            {[
              <StepOneStage key="s1" active={activeStep === 0} />,
              <StepTwoStage key="s2" active={activeStep === 1} />,
              <StepThreeStage key="s3" />,
              <StepFourStage key="s4" />,
            ].map((stage, idx) => (
              <div
                key={STEPS[idx].number}
                aria-hidden={activeStep !== idx}
                className={`absolute inset-0 transition-opacity duration-300 ease-out ${
                  activeStep === idx
                    ? "z-10 opacity-100"
                    : "pointer-events-none z-0 opacity-0"
                }`}
              >
                {stage}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
