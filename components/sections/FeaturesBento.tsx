"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  BarChart3,
  CalendarCheck,
  Camera,
  Globe,
  Route,
  Sparkles,
} from "lucide-react";
import AiOrbScene from "@/components/three/AiOrbScene";

interface FeatureItem {
  title: string;
  description: string;
  tag: string;
  icon: ReactNode;
}

const SECONDARY_FEATURES: FeatureItem[] = [
  {
    title: "Upload or shoot 360°",
    description:
      "Use a 360° camera, or capture a panorama with your phone right in the app.",
    tag: "CAPTURE",
    icon: <Camera className="h-5 w-5 text-[#F8FAFC]" />,
  },
  {
    title: "Link places together",
    description:
      "Arrows, info points, a map and narration so visitors walk through on their own.",
    tag: "NAVIGATION",
    icon: <Route className="h-5 w-5 text-[#F8FAFC]" />,
  },
  {
    title: "Publish anywhere",
    description:
      "Share a link, embed it on your website, or download a copy that works offline.",
    tag: "DISTRIBUTION",
    icon: <Globe className="h-5 w-5 text-[#F8FAFC]" />,
  },
  {
    title: "See who visited",
    description:
      "Views, time spent in each place and enquiries, in one dashboard.",
    tag: "ANALYTICS",
    icon: <BarChart3 className="h-5 w-5 text-[#F8FAFC]" />,
  },
  {
    title: "Enquiries & bookings",
    description:
      '"Book a visit" buttons and messages from interested visitors.',
    tag: "CONVERSION",
    icon: <CalendarCheck className="h-5 w-5 text-[#F8FAFC]" />,
  },
];

function BentoCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const [cursor, setCursor] = useState({ x: 50, y: 50, active: false });

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setCursor({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
          active: true,
        });
      }}
      onMouseLeave={() => setCursor((prev) => ({ ...prev, active: false }))}
      className={`group relative overflow-hidden rounded-3xl border border-[#2E4365]/30 bg-[#131E32] p-6 transition-all duration-200 ease-out hover:border-[#2E4365]/60 sm:p-7 ${className}`}
    >
      {/* Cool steel spotlight (strictly #2E4365, zero purple/orange) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: cursor.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${cursor.x}% ${cursor.y}%, rgba(46, 67, 101, 0.24), transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

export default function FeaturesBento() {
  const [showReply, setShowReply] = useState(true);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setShowReply((prev) => !prev);
    }, 3200);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="mx-auto max-w-6xl border-t border-[#2E4365]/25 px-4 py-16 sm:px-6 sm:py-24 lg:py-32"
    >
      <div className="mb-10 max-w-2xl sm:mb-14">
        <span className="mb-3 inline-block font-mono text-xs tracking-wider text-[#FF4D4D]">
          02 — FEATURES
        </span>
        <h2
          id="features-heading"
          className="text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl"
        >
          Everything a tour needs
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {/* Featured Large Card (col-span-2): AI tour guide */}
        <BentoCard className="md:col-span-2">
          <div className="grid h-full grid-cols-1 items-center gap-6 sm:grid-cols-12">
            <div className="flex flex-col justify-between space-y-5 sm:col-span-7">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#2E4365]/40 bg-[#09101D]/70 px-3 py-1 font-mono text-[11px] tracking-wider text-[#94A3B8]">
                  <Sparkles className="h-3.5 w-3.5 text-[#FF4D4D]" />
                  AI TOUR GUIDE
                </div>
                <h3 className="text-2xl font-semibold tracking-tight text-[#F8FAFC]">
                  AI tour guide
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                  Visitors ask questions about any place and get answers from
                  your tour content.
                </p>
              </div>

              {/* Animated micro-chat UI loop */}
              <div className="space-y-2.5 rounded-2xl border border-[#2E4365]/30 bg-[#09101D]/80 p-3.5">
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-br-sm border border-[#2E4365]/35 bg-[#131E32] px-3.5 py-2 text-xs text-[#F8FAFC]">
                    Where is the main auditorium?
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#FF4D4D] shadow-[0_0_8px_rgba(255,77,77,0.8)]" />
                  <div className="min-h-[42px] rounded-2xl rounded-bl-sm border border-[#2E4365]/30 bg-[#131E32]/85 px-3.5 py-2 text-xs leading-relaxed text-[#94A3B8] transition-all duration-200 ease-out">
                    {showReply ? (
                      <span className="text-[#F8FAFC]">
                        2nd floor, East Wing — click the arrow ahead to walk
                        right in.
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#94A3B8]">
                        Checking tour map
                        <span className="animate-pulse">...</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="relative h-[220px] w-full sm:col-span-5 sm:h-[270px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, rgba(46, 67, 101, 0.36), transparent 68%)",
                }}
              />
              <AiOrbScene />
            </div>
          </div>
        </BentoCard>

        {/* Remaining 5 Cards */}
        {SECONDARY_FEATURES.map((feature) => (
          <BentoCard key={feature.title}>
            <div className="flex h-full flex-col justify-between gap-6">
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2E4365]/40 bg-[#09101D]/80 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:border-[#FF4D4D]/50">
                    {feature.icon}
                  </div>
                  <span className="font-mono text-[10px] tracking-wider text-[#94A3B8]">
                    {feature.tag}
                  </span>
                </div>

                <h3 className="text-lg font-semibold tracking-tight text-[#F8FAFC]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  {feature.description}
                </p>
              </div>

              <div className="flex items-center gap-2 font-mono text-[11px] text-[#94A3B8] transition-colors duration-150 group-hover:text-[#F8FAFC]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D4D]/80 transition-transform duration-150 group-hover:scale-125" />
                Included in every tour
              </div>
            </div>
          </BentoCard>
        ))}
      </div>
    </section>
  );
}
