import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import Box from './Box.jsx';
import { C } from './palette.js';

export default function HeroCup() {
  const group = useRef();

  useFrame((_, dt) => {
    const t = performance.now() / 1000;
    if (!group.current) return;
    group.current.position.y = 0.2 + Math.sin(t * 1.2) * 0.12;
    group.current.rotation.y = -0.35 + Math.sin(t * 0.4) * 0.08;
  });

  return (
    <group ref={group} position={[3.5, 0.2, 3.5]} rotation={[0, -0.35, 0]}>
      <Box size={[2.6, 2.6, 2.6]} position={[0, 1.3, 0]} color={C.cream} />
      <Box size={[2.2, 0.1, 2.2]} position={[0, 2.61, 0]} color={C.bean} />
      <Box size={[2.8, 0.15, 2.8]} position={[0, 2.68, 0]} color={C.terracotta} />
      <Box size={[3.6, 0.2, 3.6]} position={[0, 0.1, 0]} color={C.cream} />
      <Box size={[3.9, 0.1, 3.9]} position={[0, 0.16, 0]} color={C.terracotta} />
      <Box size={[0.3, 1.2, 0.6]} position={[1.6, 1.6, 0]} color={C.cream} />
      <Box size={[0.7, 0.3, 0.6]} position={[1.85, 2.05, 0]} color={C.cream} />
      <Box size={[0.7, 0.3, 0.6]} position={[1.85, 1.15, 0]} color={C.cream} />
    </group>
  );
}
