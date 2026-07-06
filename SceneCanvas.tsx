import { Suspense, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import * as THREE from 'three';
import Samurai from './Samurai';
import SakuraPetals from './SakuraPetals';
import Fog from './Fog';
import Moon from './Moon';

/** Reads the page scroll position (0-1) and gently moves the camera through
 * the scene to match — the "jo / ha / kyū" pacing described in the copy. */
function CameraRig({ scrollProgress }: { scrollProgress: React.MutableRefObject<number> }) {
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3(0, 0.6, 0));

  useFrame(() => {
    const p = scrollProgress.current;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, Math.sin(p * Math.PI) * 1.4, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0.4 + p * 1.1, 0.04);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 4.6 - p * 1.6, 0.04);
    camera.lookAt(target.current);
  });
  return null;
}

export default function SceneCanvas({ scrollProgress }: { scrollProgress: React.MutableRefObject<number> }) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      camera={{ fov: 42, position: [0, 0.4, 4.6], near: 0.1, far: 60 }}
    >
      <color attach="background" args={['#0B0C0E']} />
      <fog attach="fog" args={['#0B0C0E', 4, 14]} />

      <ambientLight intensity={0.18} />
      <directionalLight
        position={[3, 5, -4]}
        intensity={0.5}
        color="#D42E3F"
        castShadow
      />
      <pointLight position={[-2, 1.5, 2]} intensity={0.6} color="#8FD6FF" />

      <Suspense fallback={null}>
        <Moon />
        <Stars radius={40} depth={20} count={1800} factor={2} saturation={0} fade speed={0.4} />
        <Samurai scrollProgress={scrollProgress} />
        <SakuraPetals />
        <Fog />
      </Suspense>

      <CameraRig scrollProgress={scrollProgress} />
    </Canvas>
  );
}
