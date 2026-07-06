import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * The katana is the site's signature element: a supernaturally glowing
 * steel-blue blade (the hamon "temper line" rendered as pure emissive light)
 * that anchors the samurai and later, in the UI, "cuts" between chapters.
 */
export default function Katana({ scrollProgress }: { scrollProgress?: React.MutableRefObject<number> }) {
  const bladeMat = useRef<THREE.MeshStandardMaterial>(null);
  const light = useRef<THREE.PointLight>(null);
  const t = useRef(0);

  const handleMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#1a1310', roughness: 0.8, metalness: 0.1 }),
    [],
  );
  const guardMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#C9A24B', roughness: 0.3, metalness: 0.8 }),
    [],
  );

  useFrame((_, delta) => {
    t.current += delta;
    const pulse = 0.75 + Math.sin(t.current * 2.4) * 0.25;
    if (bladeMat.current) bladeMat.current.emissiveIntensity = pulse * 1.6;
    if (light.current) light.current.intensity = pulse * 2.2;
  });

  return (
    <group>
      {/* handle (tsuka) */}
      <mesh position={[0, -0.32, 0]} material={handleMat}>
        <cylinderGeometry args={[0.028, 0.028, 0.42, 8]} />
      </mesh>
      {/* guard (tsuba) */}
      <mesh position={[0, -0.08, 0]} rotation={[Math.PI / 2, 0, 0]} material={guardMat}>
        <torusGeometry args={[0.06, 0.012, 8, 16]} />
      </mesh>
      {/* blade */}
      <mesh position={[0, 0.55, 0]}>
        <boxGeometry args={[0.035, 1.25, 0.008]} />
        <meshStandardMaterial
          ref={bladeMat}
          color="#DCEFFF"
          emissive="#8FD6FF"
          emissiveIntensity={1.4}
          roughness={0.15}
          metalness={0.9}
          toneMapped={false}
        />
      </mesh>
      {/* faint blade core light so the glow casts onto nearby fog/petals */}
      <pointLight ref={light} position={[0, 0.6, 0]} color="#8FD6FF" intensity={2} distance={2.5} />
    </group>
  );
}
