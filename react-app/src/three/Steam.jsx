import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export default function Steam({ origin = [3.5, 0, 3.5] }) {
  const pieces = useMemo(() =>
    Array.from({ length: 14 }, () => ({
      size: 0.22 + Math.random() * 0.25,
      x: (Math.random() - 0.5) * 1.0,
      z: (Math.random() - 0.5) * 1.0,
      startY: Math.random() * 3 + 3,
      speed: 0.5 + Math.random() * 1.0,
    })),
    []
  );
  const refs = useRef([]);

  useFrame((_, dt) => {
    const t = performance.now() / 1000;
    refs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const p = pieces[i];
      mesh.position.y += p.speed * (1 + Math.sin(t + i) * 0.3) * dt;
      mesh.position.x = p.x + Math.sin(t * 0.8 + i) * 0.1;
      mesh.rotation.y += 0.01;
      if (mesh.position.y > 8) {
        mesh.position.y = p.startY - 2;
        mesh.material.opacity = 0.85;
      } else {
        mesh.material.opacity = Math.max(0, 0.85 - (mesh.position.y - 3) * 0.17);
      }
    });
  });

  return (
    <group position={origin}>
      {pieces.map((p, i) => (
        <mesh
          key={i}
          ref={(el) => (refs.current[i] = el)}
          position={[p.x, p.startY, p.z]}
        >
          <boxGeometry args={[p.size, p.size, p.size]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.85} />
        </mesh>
      ))}
    </group>
  );
}
