import { useEffect, useState } from 'react';

export interface PerformanceProfile {
  reducedMotion: boolean;
  isMobile: boolean;
  webGLSupported: boolean;
  dpr: [number, number];
  particleCount: number;
}

function detectWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export function useDevicePerformance(): PerformanceProfile {
  const [profile, setProfile] = useState<PerformanceProfile>(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mobile = typeof window !== 'undefined' ? window.innerWidth < 768 : false;
    return {
      reducedMotion: reduced,
      isMobile: mobile,
      webGLSupported: detectWebGL(),
      dpr: mobile ? [1, 1.5] : [1, 2],
      particleCount: mobile ? 45 : 130,
    };
  });

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      const mobile = window.innerWidth < 768;
      const reduced = motionQuery.matches;
      setProfile({
        reducedMotion: reduced,
        isMobile: mobile,
        webGLSupported: detectWebGL(),
        dpr: mobile ? [1, 1.5] : [1, 2],
        particleCount: reduced ? 20 : mobile ? 45 : 130,
      });
    };

    motionQuery.addEventListener('change', update);
    window.addEventListener('resize', update);
    return () => {
      motionQuery.removeEventListener('change', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return profile;
}
