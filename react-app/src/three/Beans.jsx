import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';

const BEAN_COLORS = [
  ['#7A3E1E', '#5B2A12'],
  ['#8B4A24', '#6B3418'],
  ['#6B3318', '#4A210D'],
];

export default function Beans({ count = 24 }) {
  const beans = useMemo(() =>
    Array.from({ length: count }, () => {
      const r = 6 + Math.random() * 6;
      const palette = BEAN_COLORS[Math.floor(Math.random() * BEAN_COLORS.length)];
      return {
        r,
        a: Math.random() * Math.PI * 2,
        speed: 0.0015 + Math.random() * 0.002,
        y: 2 + Math.random() * 6,
        yOff: Math.random() * Math.PI * 2,
        spin: [
          (Math.random() - 0.5) * 0.01,
          (Math.random() - 0.5) * 0.01,
          (Math.random() - 0.5) * 0.01,
        ],
        lightColor: palette[0],
        darkColor: palette[1],
        rot: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI],
      };
    }),
    [count]
  );

  const refs = useRef([]);

  useFrame((_, dt) => {
    const t = performance.now() / 1000;
    refs.current.forEach((g, i) => {
      if (!g) return;
      const b = beans[i];
      b.a += b.speed * 60 * dt;
      g.position.x = Math.cos(b.a) * b.r;
      g.position.z = Math.sin(b.a) * b.r;
      g.position.y = b.y + Math.sin(t * 0.7 + b.yOff) * 0.5;
      g.rotation.x += b.spin[0] * 60 * dt;
      g.rotation.y += b.spin[1] * 60 * dt;
      g.rotation.z += b.spin[2] * 60 * dt;
    });
  });

  // a bean = two halves with a thin dark seam between — classic bean silhouette, still boxy
  return (
    <group>
      {beans.map((b, i) => (
        <group
          key={i}
          ref={(el) => (refs.current[i] = el)}
          rotation={b.rot}
        >
          <mesh position={[-0.09, 0, 0]} castShadow>
            <boxGeometry args={[0.18, 0.22, 0.42]} />
            <meshLambertMaterial color={b.lightColor} flatShading />
          </mesh>
          <mesh position={[0.09, 0, 0]} castShadow>
            <boxGeometry args={[0.18, 0.22, 0.42]} />
            <meshLambertMaterial color={b.lightColor} flatShading />
          </mesh>
          <mesh position={[0, 0, 0]} castShadow={false}>
            <boxGeometry args={[0.04, 0.24, 0.44]} />
            <meshLambertMaterial color={b.darkColor} flatShading />
          </mesh>
        </group>
      ))}
    </group>
  );
}
