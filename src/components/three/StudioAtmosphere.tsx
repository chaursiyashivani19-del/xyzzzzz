import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { createMistTexture, createParticleSpriteTexture } from './bottleTexture';

interface StudioAtmosphereProps {
  particleCount?: number;
  showOrbitals?: boolean;
}

export const StudioAtmosphere: React.FC<StudioAtmosphereProps> = ({
  particleCount = 120,
  showOrbitals = true,
}) => {
  const pointsRef = useRef<THREE.Points>(null);
  const mist1Ref = useRef<THREE.Mesh>(null);
  const mist2Ref = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  const particleSprite = useMemo(() => createParticleSpriteTexture(), []);
  const mistTexture = useMemo(() => createMistTexture(), []);

  const particlePositions = useMemo(() => {
    const arr = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 8.5;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 6.5;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 5.5 - 0.6;
    }
    return arr;
  }, [particleCount]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.025;
      pointsRef.current.position.y = Math.sin(t * 0.35) * 0.12;
    }
    if (mist1Ref.current) {
      mist1Ref.current.rotation.z += delta * 0.02;
      mist1Ref.current.position.x = Math.sin(t * 0.25) * 0.35 - 0.4;
    }
    if (mist2Ref.current) {
      mist2Ref.current.rotation.z -= delta * 0.018;
      mist2Ref.current.position.x = Math.cos(t * 0.2) * 0.35 + 0.5;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.08;
      ring1Ref.current.rotation.x = Math.PI * 0.38 + Math.sin(t * 0.3) * 0.05;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.06;
    }
  });

  return (
    <>
      {/* Studio Ambient & Key/Rim Lights */}
      <ambientLight intensity={0.22} color="#d4d7e0" />
      <directionalLight
        position={[4, 6, 4]}
        intensity={2.4}
        color="#ffffff"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <spotLight
        position={[-4.5, 3.5, 2.5]}
        angle={0.45}
        penumbra={0.85}
        intensity={4.5}
        color="#d8dce6"
      />
      <pointLight position={[0, -3, 2]} intensity={1.1} color="#8c909c" />

      {/* Procedural Studio Lightformers for realistic glass & chrome specular streaks */}
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 4, 0, 0]}>
          {/* Overhead diffused strip */}
          <Lightformer
            form="rect"
            intensity={3.5}
            color="#ffffff"
            scale={[6, 1.2, 1]}
            position={[0, 4.5, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          />
          {/* Left razor rim strip */}
          <Lightformer
            form="rect"
            intensity={4.2}
            color="#e2e6f0"
            scale={[0.8, 7, 1]}
            position={[-4.5, 0.5, 1.5]}
            rotation={[0, Math.PI / 2.2, 0]}
          />
          {/* Right cool graphite fill strip */}
          <Lightformer
            form="rect"
            intensity={2.8}
            color="#a9adb8"
            scale={[1.1, 6, 1]}
            position={[4.5, 0, 1]}
            rotation={[0, -Math.PI / 2.2, 0]}
          />
          {/* Subtle back halo ring */}
          <Lightformer
            form="ring"
            intensity={1.8}
            color="#ffffff"
            scale={[3.5, 3.5, 1]}
            position={[0, 0.5, -5]}
          />
        </group>
      </Environment>

      {/* Floating Metallic Micro-Particles */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          map={particleSprite}
          size={0.065}
          transparent
          opacity={0.72}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          color="#d7dae2"
          sizeAttenuation
        />
      </points>

      {/* Atmospheric Smoke / Mist Planes */}
      <mesh ref={mist1Ref} position={[-0.4, -0.35, -1.7]}>
        <planeGeometry args={[7.5, 5.5]} />
        <meshBasicMaterial
          map={mistTexture}
          transparent
          opacity={0.42}
          depthWrite={false}
        />
      </mesh>
      <mesh ref={mist2Ref} position={[0.6, 0.45, -2.1]}>
        <planeGeometry args={[6.5, 5]} />
        <meshBasicMaterial
          map={mistTexture}
          transparent
          opacity={0.32}
          depthWrite={false}
        />
      </mesh>

      {/* Minimalist Architectural Metallic Orbital Rings */}
      {showOrbitals && (
        <group position={[0, 0, -0.7]}>
          <mesh ref={ring1Ref} rotation={[Math.PI * 0.38, 0.25, 0]}>
            <torusGeometry args={[2.15, 0.0055, 12, 120]} />
            <meshStandardMaterial
              color="#9a9ea8"
              metalness={1}
              roughness={0.2}
              transparent
              opacity={0.45}
            />
          </mesh>
          <mesh ref={ring2Ref} rotation={[-Math.PI * 0.3, -0.4, 0]}>
            <torusGeometry args={[2.55, 0.004, 12, 120]} />
            <meshStandardMaterial
              color="#636670"
              metalness={0.95}
              roughness={0.25}
              transparent
              opacity={0.35}
            />
          </mesh>
        </group>
      )}
    </>
  );
};
