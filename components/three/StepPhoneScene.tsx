"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Center, Float, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import ModelStage from "@/components/three/ModelStage";

const MODEL_PATH = "/models/step-phone-opt.glb";

function PhoneModel() {
  const { scene } = useGLTF(MODEL_PATH);
  const groupRef = useRef<THREE.Group>(null);

  const normalizedScale = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const size = new THREE.Vector3();
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    return 2.35 / maxDim;
  }, [scene]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const targetY = Math.sin(state.clock.elapsedTime * 0.65) * 0.28 - 0.15;
    groupRef.current.rotation.y = THREE.MathUtils.damp(
      groupRef.current.rotation.y,
      targetY,
      3.5,
      delta
    );
  });

  return (
    <Float speed={1.4} rotationIntensity={0.08} floatIntensity={0.2}>
      <group ref={groupRef}>
        {/* Bright front-left fill & subtle screen glow so phone edges pop */}
        <pointLight position={[-1.8, 0.8, 2.2]} intensity={3.2} color="#F8FAFC" />
        <pointLight position={[0.2, 0.1, 1.3]} intensity={1.8} color="#60A5FA" />
        <Center>
          <primitive object={scene} scale={normalizedScale} />
        </Center>
      </group>
    </Float>
  );
}

useGLTF.preload(MODEL_PATH);

function MobilePhoneFallback() {
  return (
    <div className="flex h-full min-h-[260px] flex-col justify-between rounded-3xl border border-[#2E4365]/30 bg-[#131E32]/75 p-6">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs tracking-wider text-[#94A3B8]">
          360° CAPTURE
        </span>
        <span className="rounded-full border border-[#2E4365]/40 bg-[#09101D] px-2.5 py-1 font-mono text-[11px] text-[#FF4D4D]">
          STEP 02 / 04
        </span>
      </div>
      <div className="my-6 flex items-center justify-center">
        <div className="flex h-24 w-14 items-center justify-center rounded-2xl border border-[#2E4365]/50 bg-[#09101D] shadow-inner">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF4D4D] shadow-[0_0_12px_rgba(255,77,77,0.85)]" />
        </div>
      </div>
      <p className="font-mono text-[11px] text-[#94A3B8]">
        UPLOAD OR SHOOT PANORAMA
      </p>
    </div>
  );
}

export default function StepPhoneScene() {
  return (
    <ModelStage
      cameraPosition={[0, 0.25, 3.4]}
      fov={36}
      environmentIntensity={1.5}
      ambientIntensity={0.8}
      keyLightIntensity={2.8}
      rimLightIntensity={1.8}
      rimLightColor="#60A5FA"
      fallback={<MobilePhoneFallback />}
    >
      <PhoneModel />
    </ModelStage>
  );
}
