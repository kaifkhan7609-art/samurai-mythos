import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const COUNT = 140;

/** A single petal shape: a slightly cupped, notched plane rather than a flat square,
 * so it catches light like real sakura petals instead of reading as confetti. */
function petalGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.05, 0.05, 0.05, 0.15, 0, 0.2);
  shape.bezierCurveTo(-0.02, 0.22, -0.03, 0.22, -0.05, 0.2);
  shape.bezierCurveTo(-0.05, 0.15, -0.05, 0.05, 0, 0);
  return new THREE.ShapeGeometry(shape);
}

type Petal = {
  x: number;
  y: number;
  z: number;
  speed: number;
  drift: number;
  rotSpeed: number;
  phase: number;
};

export default function SakuraPetals() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const geometry = useMemo(() => petalGeometry(), []);
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#F0B8C9',
        roughness: 0.6,
        metalness: 0,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.9,
      }),
    [],
  );

  const petals = useMemo<Petal[]>(
    () =>
      Array.from({ length: COUNT }, () => ({
        x: (Math.random() - 0.5) * 12,
        y: Math.random() * 10 - 2,
        z: (Math.random() - 0.5) * 8,
        speed: 0.3 + Math.random() * 0.5,
        drift: 0.2 + Math.random() * 0.6,
        rotSpeed: 0.5 + Math.random() * 1.5,
        phase: Math.random() * Math.PI * 2,
      })),
    [],
  );

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const time = state.clock.elapsedTime;
    petals.forEach((p, i) => {
      p.y -= p.speed * delta;
      if (p.y < -3) p.y = 7 + Math.random() * 2;
      const swayX = p.x + Math.sin(time * p.drift + p.phase) * 1.2;
      dummy.position.set(swayX, p.y, p.z);
      dummy.rotation.set(time * p.rotSpeed * 0.3, time * p.rotSpeed, p.phase);
      dummy.scale.setScalar(0.8 + Math.sin(p.phase) * 0.3);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[geometry, material, COUNT]} frustumCulled={false} />
  );
}
