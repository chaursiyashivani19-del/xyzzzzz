import React, { ComponentRef, Suspense, useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { Fragrance } from '@/data/fragrances';
import { useDevicePerformance } from '@/hooks/useDevicePerformance';
import { PerfumeBottle3D } from './PerfumeBottle3D';
import { StudioAtmosphere } from './StudioAtmosphere';
import { BottleFallbackCard } from './BottleFallbackCard';

export type CameraPreset = 'front' | 'profile' | 'atomizer' | 'base';

const PRESET_VECTORS: Record<CameraPreset, { pos: [number, number, number]; target: [number, number, number] }> = {
  front: { pos: [0, 0.15, 5.1], target: [0, 0.1, 0] },
  profile: { pos: [4.2, 0.45, 2.7], target: [0, 0.1, 0] },
  atomizer: { pos: [1.6, 2.35, 3.2], target: [0, 0.9, 0] },
  base: { pos: [-2.4, -1.35, 4.1], target: [0, -0.45, 0] },
};

interface CameraPresetControllerProps {
  preset: CameraPreset;
  controlsRef: React.RefObject<ComponentRef<typeof OrbitControls>>;
}

const CameraPresetController: React.FC<CameraPresetControllerProps> = ({ preset, controlsRef }) => {
  const { camera } = useThree();
  const transitionGoal = useRef<{ pos: THREE.Vector3; target: THREE.Vector3 } | null>(null);

  useEffect(() => {
    const cfg = PRESET_VECTORS[preset];
    transitionGoal.current = {
      pos: new THREE.Vector3(...cfg.pos),
      target: new THREE.Vector3(...cfg.target),
    };
  }, [preset]);

  useFrame(() => {
    if (!transitionGoal.current) return;
    camera.position.lerp(transitionGoal.current.pos, 0.08);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(transitionGoal.current.target, 0.08);
      controlsRef.current.update();
    }
    if (camera.position.distanceTo(transitionGoal.current.pos) < 0.03) {
      transitionGoal.current = null;
    }
  });

  return null;
};

interface ProductShowcaseCanvasProps {
  fragrance: Fragrance;
  preset: CameraPreset;
  capOpen: boolean;
  autoRotate?: boolean;
  scale?: number;
}

export const ProductShowcaseCanvas: React.FC<ProductShowcaseCanvasProps> = ({
  fragrance,
  preset,
  capOpen,
  autoRotate = true,
  scale = 1.12,
}) => {
  const perf = useDevicePerformance();
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);

  if (!perf.webGLSupported || perf.reducedMotion) {
    return (
      <div className="flex h-full w-full items-center justify-center py-8">
        <BottleFallbackCard fragrance={fragrance} size="lg" />
      </div>
    );
  }

  return (
    <div className="relative h-full w-full cursor-grab active:cursor-grabbing" data-cursor="DRAG">
      <Canvas
        shadows
        dpr={perf.dpr}
        camera={{ position: [0, 0.15, 5.1], fov: 35, near: 0.1, far: 50 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
      >
        <Suspense fallback={null}>
          <StudioAtmosphere
            particleCount={Math.floor(perf.particleCount * 0.7)}
            showOrbitals={false}
          />
          <PerfumeBottle3D
            fragrance={fragrance}
            scale={perf.isMobile ? scale * 0.85 : scale}
            autoRotateSpeed={autoRotate ? 0.12 : 0}
            mouseParallax={false}
            capOpen={capOpen}
            interactiveTilt={false}
          />
          <ContactShadows
            position={[0, -1.38, 0]}
            opacity={0.65}
            scale={6}
            blur={2.4}
            far={3}
            color="#000000"
          />
          <OrbitControls
            ref={controlsRef}
            enableZoom={false}
            enablePan={false}
            minPolarAngle={Math.PI / 5}
            maxPolarAngle={Math.PI / 1.45}
            dampingFactor={0.05}
            enableDamping
          />
          <CameraPresetController preset={preset} controlsRef={controlsRef} />
        </Suspense>
      </Canvas>
    </div>
  );
};
