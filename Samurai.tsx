import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import Katana from './Katana';

/**
 * The samurai is intentionally NOT a photoreal rigged character — it's a
 * stylized ink-silhouette warrior built entirely from primitive geometry,
 * matched to the woodblock-print / kabuto-armor aesthetic of the site.
 * This keeps the bundle dependency-free (no external .glb) while still
 * reading unmistakably as a samurai: sloped ō-sode shoulder guards, a
 * crescent-horned kabuto helmet, and a lowered stance gripping the katana.
 */

const INK = '#0d0e12';
const TRIM = '#C9A24B'; // gold leaf trim on lacquered armor
const CRIMSON = '#7a1620';

export default function Samurai({ scrollProgress }: { scrollProgress: React.MutableRefObject<number> }) {
  const group = useRef<THREE.Group>(null);
  const breath = useRef(0);

  const armorMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: INK, roughness: 0.55, metalness: 0.35 }),
    [],
  );
  const trimMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: TRIM, roughness: 0.3, metalness: 0.7, emissive: TRIM, emissiveIntensity: 0.08 }),
    [],
  );
  const crimsonMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: CRIMSON, roughness: 0.6, metalness: 0.2 }),
    [],
  );

  useFrame((state, delta) => {
    if (!group.current) return;
    breath.current += delta;
    // idle breathing / weight-shift
    group.current.position.y = -1.4 + Math.sin(breath.current * 0.8) * 0.03;
    group.current.rotation.y = -0.15 + Math.sin(breath.current * 0.15) * 0.05;

    // scroll-linked reveal: the warrior slowly rises and turns toward the viewer
    const p = scrollProgress.current;
    group.current.position.z = THREE.MathUtils.lerp(0, 1.2, Math.min(p * 2, 1));
    group.current.rotation.y = THREE.MathUtils.lerp(-0.6, 0.05, Math.min(p * 2, 1));
  });

  return (
    <group ref={group} position={[0, -1.4, 0]} scale={1.05}>
      {/* legs / stance */}
      <mesh position={[-0.32, 0.55, 0]} material={armorMat} castShadow>
        <capsuleGeometry args={[0.16, 0.9, 4, 8]} />
      </mesh>
      <mesh position={[0.32, 0.4, 0.15]} rotation={[0.35, 0, 0]} material={armorMat} castShadow>
        <capsuleGeometry args={[0.16, 0.9, 4, 8]} />
      </mesh>

      {/* hakama / waist wrap */}
      <mesh position={[0, 1.05, 0]} material={crimsonMat} castShadow>
        <cylinderGeometry args={[0.42, 0.34, 0.5, 8]} />
      </mesh>

      {/* torso do-maru armor */}
      <mesh position={[0, 1.55, 0]} material={armorMat} castShadow>
        <cylinderGeometry args={[0.34, 0.4, 0.7, 8]} />
      </mesh>
      {/* armor lames (segmented plates) */}
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0, 1.28 + i * 0.13, 0]} material={trimMat}>
          <torusGeometry args={[0.4 - i * 0.02, 0.012, 6, 24]} />
        </mesh>
      ))}

      {/* shoulder guards (ō-sode) */}
      <mesh position={[-0.5, 1.85, 0]} rotation={[0, 0, 0.25]} material={armorMat} castShadow>
        <boxGeometry args={[0.32, 0.5, 0.08]} />
      </mesh>
      <mesh position={[0.5, 1.85, 0]} rotation={[0, 0, -0.25]} material={armorMat} castShadow>
        <boxGeometry args={[0.32, 0.5, 0.08]} />
      </mesh>

      {/* arms */}
      <mesh position={[-0.42, 1.35, 0.1]} rotation={[0.2, 0, 0.15]} material={armorMat}>
        <capsuleGeometry args={[0.09, 0.55, 4, 8]} />
      </mesh>
      <mesh position={[0.4, 1.3, 0.18]} rotation={[0.5, 0, -0.35]} material={armorMat}>
        <capsuleGeometry args={[0.09, 0.55, 4, 8]} />
      </mesh>

      {/* neck guard + head */}
      <mesh position={[0, 2.02, 0]} material={armorMat}>
        <cylinderGeometry args={[0.14, 0.16, 0.12, 8]} />
      </mesh>
      <mesh position={[0, 2.18, 0.02]} material={armorMat}>
        <sphereGeometry args={[0.15, 12, 12]} />
      </mesh>

      {/* kabuto helmet dome */}
      <mesh position={[0, 2.3, 0]} material={armorMat} castShadow>
        <sphereGeometry args={[0.19, 12, 12, 0, Math.PI * 2, 0, Math.PI / 1.7]} />
      </mesh>
      {/* crescent moon horns — the maedate, signature kuwagata crest */}
      <mesh position={[-0.1, 2.42, 0.08]} rotation={[0, 0, 0.6]} material={trimMat}>
        <torusGeometry args={[0.14, 0.015, 6, 16, Math.PI]} />
      </mesh>
      <mesh position={[0.1, 2.42, 0.08]} rotation={[0, Math.PI, -0.6]} material={trimMat}>
        <torusGeometry args={[0.14, 0.015, 6, 16, Math.PI]} />
      </mesh>

      {/* katana held forward, glowing */}
      <group position={[0.55, 1.15, 0.35]} rotation={[0.9, 0.3, -0.4]}>
        <Katana scrollProgress={scrollProgress} />
      </group>

      {/* sheathed wakizashi at the hip, small detail */}
      <mesh position={[-0.25, 1.05, -0.18]} rotation={[0, 0.3, 1.4]} material={crimsonMat}>
        <cylinderGeometry args={[0.025, 0.025, 0.55, 8]} />
      </mesh>
    </group>
  );
}
