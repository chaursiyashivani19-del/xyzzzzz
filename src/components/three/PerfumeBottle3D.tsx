import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Fragrance } from '@/data/fragrances';
import { createBottleLabelTexture } from './bottleTexture';

interface PerfumeBottle3DProps {
  fragrance: Fragrance;
  scale?: number;
  autoRotateSpeed?: number;
  mouseParallax?: boolean;
  capOpen?: boolean;
  scrollProgress?: number;
  interactiveTilt?: boolean;
}

function createRoundedRectShape(width: number, depth: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -depth / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + depth - radius);
  shape.quadraticCurveTo(x + width, y + depth, x + width - radius, y + depth);
  shape.lineTo(x + radius, y + depth);
  shape.quadraticCurveTo(x, y + depth, x, y + depth - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

function createFlutedShape(radius: number, flutes: number, amplitude: number): THREE.Shape {
  const shape = new THREE.Shape();
  const segments = flutes * 12;
  for (let i = 0; i <= segments; i++) {
    const theta = (i / segments) * Math.PI * 2;
    const r = radius + Math.cos(theta * flutes) * amplitude;
    const px = Math.cos(theta) * r;
    const py = Math.sin(theta) * r;
    if (i === 0) shape.moveTo(px, py);
    else shape.lineTo(px, py);
  }
  return shape;
}

export const PerfumeBottle3D: React.FC<PerfumeBottle3DProps> = ({
  fragrance,
  scale = 1,
  autoRotateSpeed = 0.22,
  mouseParallax = true,
  capOpen = false,
  scrollProgress = 0,
  interactiveTilt = true,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const capGroupRef = useRef<THREE.Group>(null);
  const labelTexture = useMemo(() => createBottleLabelTexture(fragrance), [fragrance]);

  // Procedural geometries based on silhouette
  const geometries = useMemo(() => {
    const sil = fragrance.silhouette;

    let bodyGeo: THREE.BufferGeometry;
    let liquidGeo: THREE.BufferGeometry;
    let baseGlassGeo: THREE.BufferGeometry;
    let capGeo: THREE.BufferGeometry;

    if (sil === 'fluted') {
      const shape = createFlutedShape(0.68, 18, 0.032);
      bodyGeo = new THREE.ExtrudeGeometry(shape, {
        depth: 2.05,
        bevelEnabled: true,
        bevelThickness: 0.06,
        bevelSize: 0.05,
        bevelSegments: 5,
      });
      bodyGeo.rotateX(-Math.PI / 2);
      bodyGeo.translate(0, -1.02, 0);

      liquidGeo = new THREE.CylinderGeometry(0.57, 0.56, 1.62, 48);
      liquidGeo.translate(0, -0.08, 0);

      baseGlassGeo = new THREE.CylinderGeometry(0.66, 0.64, 0.24, 48);
      baseGlassGeo.translate(0, -0.92, 0);

      capGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.78, 48);
    } else if (sil === 'faceted') {
      bodyGeo = new THREE.CylinderGeometry(0.64, 0.78, 2.1, 8, 1);
      bodyGeo.rotateY(Math.PI / 8);
      liquidGeo = new THREE.CylinderGeometry(0.52, 0.64, 1.62, 8, 1);
      liquidGeo.rotateY(Math.PI / 8);
      liquidGeo.translate(0, -0.09, 0);

      baseGlassGeo = new THREE.CylinderGeometry(0.69, 0.76, 0.25, 8, 1);
      baseGlassGeo.rotateY(Math.PI / 8);
      baseGlassGeo.translate(0, -0.92, 0);

      capGeo = new THREE.CylinderGeometry(0.38, 0.42, 0.72, 8, 1);
      capGeo.rotateY(Math.PI / 8);
    } else if (sil === 'apothecary') {
      const shape = createRoundedRectShape(1.56, 0.94, 0.14);
      bodyGeo = new THREE.ExtrudeGeometry(shape, {
        depth: 1.62,
        bevelEnabled: true,
        bevelThickness: 0.08,
        bevelSize: 0.07,
        bevelSegments: 6,
      });
      bodyGeo.rotateX(-Math.PI / 2);
      bodyGeo.translate(0, -0.95, 0);

      const liqShape = createRoundedRectShape(1.32, 0.72, 0.09);
      liquidGeo = new THREE.ExtrudeGeometry(liqShape, {
        depth: 1.24,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.03,
        bevelSegments: 3,
      });
      liquidGeo.rotateX(-Math.PI / 2);
      liquidGeo.translate(0, -0.7, 0);

      baseGlassGeo = new THREE.BoxGeometry(1.42, 0.22, 0.8);
      baseGlassGeo.translate(0, -0.84, 0);

      const capShape = createRoundedRectShape(0.92, 0.62, 0.08);
      capGeo = new THREE.ExtrudeGeometry(capShape, {
        depth: 0.56,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.04,
        bevelSegments: 4,
      });
      capGeo.rotateX(-Math.PI / 2);
      capGeo.translate(0, -0.28, 0);
    } else {
      // 'monolith' default flagship
      const shape = createRoundedRectShape(1.34, 0.76, 0.11);
      bodyGeo = new THREE.ExtrudeGeometry(shape, {
        depth: 2.02,
        bevelEnabled: true,
        bevelThickness: 0.07,
        bevelSize: 0.06,
        bevelSegments: 6,
      });
      bodyGeo.rotateX(-Math.PI / 2);
      bodyGeo.translate(0, -1.02, 0);

      const liqShape = createRoundedRectShape(1.12, 0.56, 0.07);
      liquidGeo = new THREE.ExtrudeGeometry(liqShape, {
        depth: 1.56,
        bevelEnabled: true,
        bevelThickness: 0.025,
        bevelSize: 0.025,
        bevelSegments: 3,
      });
      liquidGeo.rotateX(-Math.PI / 2);
      liquidGeo.translate(0, -0.77, 0);

      baseGlassGeo = new THREE.BoxGeometry(1.22, 0.24, 0.66);
      baseGlassGeo.translate(0, -0.9, 0);

      const capShape = createRoundedRectShape(0.68, 0.54, 0.07);
      capGeo = new THREE.ExtrudeGeometry(capShape, {
        depth: 0.68,
        bevelEnabled: true,
        bevelThickness: 0.045,
        bevelSize: 0.04,
        bevelSegments: 4,
      });
      capGeo.rotateX(-Math.PI / 2);
      capGeo.translate(0, -0.34, 0);
    }

    return { bodyGeo, liquidGeo, baseGlassGeo, capGeo };
  }, [fragrance.silhouette]);

  const capMetalProps = useMemo(() => {
    switch (fragrance.capFinish) {
      case 'mirror':
        return { color: '#e6e8ee', metalness: 1, roughness: 0.07 };
      case 'titanium':
        return { color: '#9ca0aa', metalness: 0.94, roughness: 0.24 };
      case 'obsidian-chrome':
        return { color: '#45474f', metalness: 0.98, roughness: 0.12 };
      default:
        return { color: '#cfd2da', metalness: 0.96, roughness: 0.18 };
    }
  }, [fragrance.capFinish]);

  const bodyTopY = fragrance.silhouette === 'apothecary' ? 0.78 : 1.09;
  const labelZ =
    fragrance.silhouette === 'fluted'
      ? 0.77
      : fragrance.silhouette === 'faceted'
      ? 0.665
      : fragrance.silhouette === 'apothecary'
      ? 0.545
      : 0.445;

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    const t = state.clock.elapsedTime;

    // Slow luxury spin + scroll rotation
    rootRef.current.rotation.y += delta * autoRotateSpeed;

    // Gentle floating levitation
    const floatY = Math.sin(t * 0.9) * 0.045;
    rootRef.current.position.y = floatY - scrollProgress * 0.15;

    if (mouseParallax && interactiveTilt) {
      const targetX = state.pointer.y * 0.14 + scrollProgress * 0.22;
      const targetZ = -state.pointer.x * 0.09;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetX,
        0.05
      );
      rootRef.current.rotation.z = THREE.MathUtils.lerp(
        rootRef.current.rotation.z,
        targetZ,
        0.05
      );
    }

    if (capGroupRef.current) {
      const targetCapY = capOpen ? bodyTopY + 0.88 : bodyTopY + 0.46;
      capGroupRef.current.position.y = THREE.MathUtils.lerp(
        capGroupRef.current.position.y,
        targetCapY,
        0.09
      );
      capGroupRef.current.rotation.z = THREE.MathUtils.lerp(
        capGroupRef.current.rotation.z,
        capOpen ? 0.12 : 0,
        0.08
      );
    }
  });

  return (
    <group ref={rootRef} scale={scale} position={[0, 0, 0]}>
      {/* Outer Thick Smoked Crystal Glass Flacon */}
      <mesh geometry={geometries.bodyGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={fragrance.glassTint}
          transmission={0.9}
          opacity={1}
          transparent
          roughness={0.055}
          metalness={0.04}
          ior={1.52}
          thickness={1.35}
          attenuationColor={fragrance.glassTint}
          attenuationDistance={1.4}
          clearcoat={1}
          clearcoatRoughness={0.04}
          envMapIntensity={2.35}
        />
      </mesh>

      {/* Heavy Glass Punt / Base Refraction Block */}
      <mesh geometry={geometries.baseGlassGeo}>
        <meshPhysicalMaterial
          color="#24252c"
          transmission={0.78}
          transparent
          roughness={0.09}
          ior={1.55}
          thickness={0.9}
          envMapIntensity={2.1}
        />
      </mesh>

      {/* Dark Liquid Fragrance Chamber */}
      <mesh geometry={geometries.liquidGeo}>
        <meshPhysicalMaterial
          color={fragrance.liquidColor}
          roughness={0.08}
          metalness={0.12}
          transmission={0.22}
          transparent
          opacity={0.95}
          clearcoat={0.9}
          envMapIntensity={1.6}
        />
      </mesh>

      {/* Internal Translucent Dip Tube */}
      <mesh position={[0, -0.02, 0]}>
        <cylinderGeometry args={[0.02, 0.022, 1.82, 16]} />
        <meshPhysicalMaterial
          color="#b8bcc6"
          transmission={0.65}
          transparent
          opacity={0.55}
          roughness={0.15}
          metalness={0.2}
        />
      </mesh>

      {/* Engraved Front Label Plaque */}
      <mesh position={[0, 0.02, labelZ]}>
        <planeGeometry args={[0.74, 0.98]} />
        <meshStandardMaterial
          map={labelTexture}
          roughness={0.34}
          metalness={0.42}
          envMapIntensity={1.2}
        />
      </mesh>

      {/* Metallic Plaque Backing Bevel */}
      <mesh position={[0, 0.02, labelZ - 0.008]}>
        <boxGeometry args={[0.76, 1.0, 0.012]} />
        <meshStandardMaterial color="#8e919a" metalness={0.95} roughness={0.22} />
      </mesh>

      {/* Brushed Silver Neck Collar */}
      <mesh position={[0, bodyTopY + 0.06, 0]}>
        <cylinderGeometry args={[0.21, 0.25, 0.16, 40]} />
        <meshStandardMaterial color="#cfd2da" metalness={0.98} roughness={0.16} envMapIntensity={2.1} />
      </mesh>

      {/* Atomizer Nozzle (revealed when cap opens) */}
      <group position={[0, bodyTopY + 0.2, 0]}>
        <mesh>
          <cylinderGeometry args={[0.12, 0.13, 0.16, 32]} />
          <meshStandardMaterial color="#d8dbe2" metalness={1} roughness={0.1} envMapIntensity={2.4} />
        </mesh>
        {/* Micro spray orifice */}
        <mesh position={[0, 0.02, 0.122]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 0.02, 16]} />
          <meshStandardMaterial color="#09090b" metalness={0.5} roughness={0.3} />
        </mesh>
      </group>

      {/* Weighted Architectural Silver Cap */}
      <group ref={capGroupRef} position={[0, bodyTopY + 0.46, 0]}>
        <mesh geometry={geometries.capGeo} castShadow>
          <meshStandardMaterial
            color={capMetalProps.color}
            metalness={capMetalProps.metalness}
            roughness={capMetalProps.roughness}
            envMapIntensity={2.4}
          />
        </mesh>
        {/* Subtle engraved ring around cap base */}
        <mesh position={[0, -0.26, 0]}>
          <cylinderGeometry args={[0.31, 0.31, 0.03, 36]} />
          <meshStandardMaterial color="#18181c" metalness={0.85} roughness={0.25} />
        </mesh>
      </group>
    </group>
  );
};
