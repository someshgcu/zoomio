"use client";

import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment } from "@react-three/drei";

export interface ModelStageProps {
  children: ReactNode;
  fallback?: ReactNode;
  cameraPosition?: [number, number, number];
  fov?: number;
  environmentIntensity?: number;
  ambientIntensity?: number;
  keyLightIntensity?: number;
  keyLightColor?: string;
  rimLightIntensity?: number;
  rimLightColor?: string;
  showContactShadows?: boolean;
  className?: string;
}

function StageFallbackCard() {
  return (
    <div className="flex h-full w-full items-center justify-center rounded-3xl border border-[#2E4365]/25 bg-[#131E32]/60 p-8 text-center">
      <div className="space-y-2">
        <div className="mx-auto h-3 w-3 rounded-full bg-[#FF4D4D] shadow-[0_0_14px_rgba(255,77,77,0.8)]" />
        <p className="font-mono text-xs tracking-wider text-[#94A3B8]">
          360° INTERACTIVE PREVIEW
        </p>
      </div>
    </div>
  );
}

export default function ModelStage({
  children,
  fallback,
  cameraPosition = [2.6, 1.6, 3.1],
  fov = 38,
  environmentIntensity = 1.4,
  ambientIntensity = 0.6,
  keyLightIntensity = 2.5,
  keyLightColor = "#FFF6EC",
  rimLightIntensity = 1.5,
  rimLightColor = "#60A5FA",
  showContactShadows = true,
  className = "",
}: ModelStageProps) {
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  const [isInView, setIsInView] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || isMobile !== false) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin: "150px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isMobile]);

  if (isMobile === null) {
    return (
      <div
        key="stage-pending"
        ref={containerRef}
        className={`relative h-full w-full ${className}`}
        aria-hidden="true"
      />
    );
  }

  if (isMobile) {
    return (
      <div
        key="stage-mobile"
        ref={containerRef}
        className={`relative h-full w-full ${className}`}
      >
        {fallback ?? <StageFallbackCard />}
      </div>
    );
  }

  return (
    <div
      key="stage-desktop"
      ref={containerRef}
      className={`relative h-full w-full ${className}`}
    >
      <Canvas
        dpr={[1, 2]}
        frameloop={isInView ? "always" : "demand"}
        camera={{ position: cameraPosition, fov, near: 0.1, far: 100 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <ambientLight intensity={ambientIntensity} color="#F8FAFC" />
        {/* Warm directional key light */}
        <directionalLight
          position={[5, 7, 5]}
          intensity={keyLightIntensity}
          color={keyLightColor}
          castShadow
        />
        {/* Cool #60A5FA rim light from behind */}
        <directionalLight
          position={[-5, 4, -5]}
          intensity={rimLightIntensity}
          color={rimLightColor}
        />

        <Suspense fallback={null}>
          <Environment
            files="/hdri/studio.hdr.exr"
            environmentIntensity={environmentIntensity}
          />
          {children}
          {showContactShadows && (
            <ContactShadows
              position={[0, -1.05, 0]}
              opacity={0.45}
              scale={10}
              blur={2.4}
              far={4}
              color="#040810"
            />
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}
