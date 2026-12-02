import React, { Suspense, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { FRAGRANCES } from '@/data/fragrances';
import { useDevicePerformance } from '@/hooks/useDevicePerformance';
import { PerfumeBottle3D } from './PerfumeBottle3D';
import { StudioAtmosphere } from './StudioAtmosphere';
import { BottleFallbackCard } from './BottleFallbackCard';

interface CameraRigProps {
  scrollProgress: number;
  mouseParallax: boolean;
}

const CameraRig: React.FC<CameraRigProps> = ({ scrollProgress, mouseParallax }) => {
  useFrame((state) => {
    const targetX = mouseParallax ? state.pointer.x * 0.35 : 0;
    const targetY = (mouseParallax ? state.pointer.y * 0.18 : 0) + scrollProgress * 0.35;
    const targetZ = 5.4 - scrollProgress * 0.85;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.045);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.045);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.045);
    state.camera.lookAt(0, 0.08, 0);
  });

  return null;
};

export const HeroCanvas: React.FC = () => {
  const perf = useDevicePerformance();
  const [scrollProgress, setScrollProgress] = useState(0);
  const heroFragrance = FRAGRANCES[0];

  useEffect(() => {
    const handleScroll = () => {
      const h = window.innerHeight || 900;
      const ratio = Math.min(1, Math.max(0, window.scrollY / h));
      setScrollProgress(ratio);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!perf.webGLSupported || perf.reducedMotion) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <BottleFallbackCard fragrance={heroFragrance} size="lg" />
      </div>
    );
  }

  return (
    <div className="relative h-full w-full" data-cursor="PARALLAX">
      <Canvas
        shadows
        dpr={perf.dpr}
        camera={{ position: [0, 0.08, 5.4], fov: 36, near: 0.1, far: 50 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.12,
        }}
      >
        <Suspense fallback={null}>
          <CameraRig scrollProgress={scrollProgress} mouseParallax={!perf.isMobile} />
          <StudioAtmosphere particleCount={perf.particleCount} showOrbitals={!perf.isMobile} />
          <PerfumeBottle3D
            fragrance={heroFragrance}
            scale={perf.isMobile ? 0.92 : 1.15}
            autoRotateSpeed={0.18}
            mouseParallax={!perf.isMobile}
            scrollProgress={scrollProgress}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};
