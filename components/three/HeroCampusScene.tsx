"use client";

import { useMemo, useState } from "react";
import { Center, Float, Html, OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import ModelStage from "@/components/three/ModelStage";

const MODEL_PATH = "/models/hero-campus-opt.glb";

interface Hotspot {
  id: string;
  label: string;
  detail: string;
  position: [number, number, number];
}

function CampusModel() {
  const { scene } = useGLTF(MODEL_PATH);
  const [activeId, setActiveId] = useState<string | null>(null);

  const { normalizedScale, hotspots } = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const size = new THREE.Vector3();
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    // Normalize so the building spans ~2.9 units across and fills ~65% of stage
    const targetSpan = 2.9;
    const scale = targetSpan / maxDim;
    const w = size.x * scale;
    const h = size.y * scale;
    const d = size.z * scale;

    const pins: Hotspot[] = [
      {
        id: "roof",
        label: "Main Atrium",
        detail: "Tap to enter 360° lobby",
        position: [0, h * 0.44, 0],
      },
      {
        id: "entrance",
        label: "AI Guide Active",
        detail: "Voice & Q&A assistant ready",
        position: [w * 0.08, -h * 0.14, d * 0.44],
      },
      {
        id: "wing",
        label: "360° Walkthrough",
        detail: "12 connected viewpoints",
        position: [-w * 0.36, h * 0.12, d * 0.12],
      },
    ];

    return { normalizedScale: scale, hotspots: pins };
  }, [scene]);

  return (
    <Float speed={1.1} rotationIntensity={0.05} floatIntensity={0.12}>
      <group position={[0, -0.05, 0]}>
        <Center>
          <primitive object={scene} scale={normalizedScale} />
        </Center>

        {hotspots.map((spot) => {
          const isOpen = activeId === spot.id;
          return (
            <Html
              key={spot.id}
              position={spot.position}
              center
              zIndexRange={[10, 0]}
            >
              <div
                className="group relative flex items-center justify-center"
                onMouseEnter={() => setActiveId(spot.id)}
                onMouseLeave={() => setActiveId(null)}
              >
                <button
                  type="button"
                  aria-label={spot.label}
                  onFocus={() => setActiveId(spot.id)}
                  onBlur={() => setActiveId(null)}
                  onClick={() =>
                    setActiveId((prev) => (prev === spot.id ? null : spot.id))
                  }
                  className="relative flex h-6 w-6 items-center justify-center rounded-full focus:outline-none"
                >
                  <span className="absolute h-5 w-5 animate-ping rounded-full bg-[#FF4D4D]/55" />
                  <span className="relative h-3 w-3 rounded-full border border-[#F8FAFC]/80 bg-[#FF4D4D] shadow-[0_0_12px_rgba(255,77,77,0.9)] transition-transform duration-150 ease-out group-hover:scale-125" />
                </button>

                <div
                  className={`pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-xl border border-[#2E4365]/45 bg-[#131E32]/90 px-3 py-2 text-left shadow-[0_10px_28px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-150 ease-out ${
                    isOpen
                      ? "translate-y-0 scale-100 opacity-100"
                      : "translate-y-1 scale-95 opacity-0"
                  }`}
                >
                  <p className="text-xs font-semibold text-[#F8FAFC]">
                    {spot.label}
                  </p>
                  <p className="font-mono text-[10px] text-[#94A3B8]">
                    {spot.detail}
                  </p>
                </div>
              </div>
            </Html>
          );
        })}
      </group>
    </Float>
  );
}

useGLTF.preload(MODEL_PATH);

function MobileHeroFallback() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-3xl border border-[#2E4365]/40 bg-[#131E32]">
      <img
        src="/samples/university.jpg"
        alt="Zoomio 360° campus virtual tour preview"
        className="h-full w-full object-cover brightness-90"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#09101D]/85 via-[#09101D]/20 to-[#09101D]/45"
      />

      <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-[#2E4365]/50 bg-[#09101D]/85 px-2.5 py-1 font-mono text-[10px] text-[#F8FAFC] backdrop-blur-md">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF4D4D]" />
        LIVE 360° PREVIEW
      </div>

      {/* Positioned hotspot pills on the mobile preview */}
      <div className="absolute top-[38%] left-[14%] inline-flex items-center gap-1.5 rounded-full border border-[#2E4365]/50 bg-[#131E32]/90 px-2.5 py-1 text-[11px] font-medium text-[#F8FAFC] backdrop-blur-md">
        <span className="h-2 w-2 rounded-full bg-[#FF4D4D]" />
        AI Guide Active
      </div>
      <div className="absolute top-[58%] right-[12%] inline-flex items-center gap-1.5 rounded-full border border-[#2E4365]/50 bg-[#131E32]/90 px-2.5 py-1 text-[11px] font-medium text-[#F8FAFC] backdrop-blur-md">
        <span className="h-2 w-2 rounded-full bg-[#FF4D4D]" />
        Main Atrium
      </div>
    </div>
  );
}

export default function HeroCampusScene() {
  return (
    <ModelStage
      cameraPosition={[2.35, 1.45, 2.75]}
      fov={38}
      environmentIntensity={1.4}
      keyLightIntensity={2.5}
      rimLightIntensity={1.5}
      rimLightColor="#60A5FA"
      fallback={<MobileHeroFallback />}
    >
      <CampusModel />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.6}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2.15}
      />
    </ModelStage>
  );
}
