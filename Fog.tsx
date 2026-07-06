import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision mediump float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uColor;

  // cheap value noise, good enough for drifting mist
  float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
  }

  void main() {
    vec2 uv = vUv * vec2(3.0, 1.4);
    uv.x += uTime * 0.02;
    float n = noise(uv * 2.0) * 0.6 + noise(uv * 4.0 + 10.0) * 0.4;
    float edge = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.5, vUv.y);
    float alpha = n * edge * uOpacity;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

function FogLayer({ y, z, scale, opacity, speed }: { y: number; z: number; scale: number; opacity: number; speed: number }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: Math.random() * 100 },
      uOpacity: { value: opacity },
      uColor: { value: new THREE.Color('#2b2e38') },
    }),
    [opacity],
  );

  useFrame((_, delta) => {
    uniforms.uTime.value += delta * speed;
  });

  return (
    <mesh position={[0, y, z]} rotation={[-Math.PI / 2.3, 0, 0]} scale={scale}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial
        ref={mat}
        transparent
        depthWrite={false}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}

export default function Fog() {
  return (
    <group>
      <FogLayer y={-1.6} z={-1} scale={12} opacity={0.5} speed={1} />
      <FogLayer y={-1.9} z={1.5} scale={16} opacity={0.35} speed={0.6} />
      <FogLayer y={-1.4} z={-3} scale={20} opacity={0.4} speed={0.35} />
    </group>
  );
}
