"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Center, Float, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import ModelStage from "@/components/three/ModelStage";

const MODEL_PATH = "/models/bento-ai-orb-opt.glb";

function OrbModel() {
  const { scene } = useGLTF(MODEL_PATH);
  const orbRef = useRef<THREE.Group>(null);

  const normalizedScale = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const size = new THREE.Vector3();
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    return 1.85 / maxDim;
  }, [scene]);

  useFrame((_, delta) => {
    if (!orbRef.current) return;
    orbRef.current.rotation.y += delta * 0.45;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.22}>
      <group ref={orbRef}>
        <Center>
          <primitive object={scene} scale={normalizedScale} />
        </Center>
      </group>
    </Float>
  );
}

useGLTF.preload(MODEL_PATH);

function MobileOrbFallback() {
  return (
    <div className="flex h-full min-h-[180px] items-center justify-center">
      <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-[#2E4365]/50 bg-[#09101D]/60">
        <span className="h-4 w-4 rounded-full bg-[#FF4D4D] shadow-[0_0_18px_rgba(255,77,77,0.85)]" />
      </div>
    </div>
  );
}

export default function AiOrbScene() {
  return (
    <ModelStage
      cameraPosition={[0, 0.15, 3.1]}
      fov={38}
      environmentIntensity={1.5}
      ambientIntensity={0.7}
      keyLightIntensity={2.4}
      rimLightIntensity={1.6}
      rimLightColor="#60A5FA"
      showContactShadows={false}
      fallback={<MobileOrbFallback />}
    >
      <OrbModel />
    </ModelStage>
  );
}
