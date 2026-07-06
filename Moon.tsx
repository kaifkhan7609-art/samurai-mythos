import { useMemo } from 'react';
import * as THREE from 'three';

export default function Moon() {
  const mat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#D42E3F',
        toneMapped: false,
      }),
    [],
  );
  return (
    <group position={[3.5, 3.2, -9]}>
      <mesh material={mat}>
        <circleGeometry args={[1.4, 48]} />
      </mesh>
      {/* soft halo */}
      <mesh position={[0, 0, -0.01]}>
        <circleGeometry args={[2.4, 48]} />
        <meshBasicMaterial color="#5c121a" transparent opacity={0.35} toneMapped={false} />
      </mesh>
    </group>
  );
}
