import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import Box from './Box.jsx';
import { C } from './palette.js';

// stacked-box humans — very abstract, still on-theme
function Barista({ position }) {
  const head = useRef();
  const leftArm = useRef();
  useFrame(() => {
    const t = performance.now() / 1000;
    if (head.current) head.current.rotation.y = Math.sin(t * 0.8) * 0.3;
    if (leftArm.current) leftArm.current.rotation.x = -0.4 + Math.sin(t * 2) * 0.4;
  });

  return (
    <group position={position}>
      {/* legs (hidden behind counter but anchor height) */}
      <Box size={[0.45, 1.6, 0.4]} position={[-0.22, 0.8, 0]} color={C.espresso} />
      <Box size={[0.45, 1.6, 0.4]} position={[0.22, 0.8, 0]} color={C.espresso} />
      {/* torso */}
      <Box size={[1.1, 1.4, 0.7]} position={[0, 2.3, 0]} color={C.roast} />
      {/* apron */}
      <Box size={[0.95, 1.15, 0.05]} position={[0, 2.25, 0.38]} color={C.cream} />
      {/* apron strap */}
      <Box size={[0.2, 0.15, 0.05]} position={[-0.35, 2.85, 0.4]} color={C.cream} />
      <Box size={[0.2, 0.15, 0.05]} position={[0.35, 2.85, 0.4]} color={C.cream} />
      {/* arms */}
      <Box size={[0.3, 1.2, 0.3]} position={[-0.65, 2.4, 0.1]} color={C.roast} />
      <group ref={leftArm} position={[0.65, 3.0, 0.1]}>
        <Box size={[0.3, 1.2, 0.3]} position={[0, -0.6, 0]} color={C.roast} />
      </group>
      {/* neck */}
      <Box size={[0.35, 0.2, 0.35]} position={[0, 3.1, 0]} color={C.milk} />
      {/* head */}
      <group ref={head} position={[0, 3.55, 0]}>
        <Box size={[0.8, 0.9, 0.8]} position={[0, 0, 0]} color={C.milk} />
        {/* hair */}
        <Box size={[0.85, 0.25, 0.85]} position={[0, 0.4, 0]} color={C.espresso} />
        {/* eyes */}
        <Box size={[0.1, 0.08, 0.04]} position={[-0.18, 0.02, 0.42]} color={C.espresso} />
        <Box size={[0.1, 0.08, 0.04]} position={[0.18, 0.02, 0.42]} color={C.espresso} />
      </group>
    </group>
  );
}

function Customer({ position, rotation = [0, 0, 0], shirtColor = C.sage }) {
  const body = useRef();
  useFrame(() => {
    if (!body.current) return;
    const t = performance.now() / 1000;
    body.current.rotation.z = Math.sin(t * 0.6) * 0.02;
  });

  return (
    <group position={position} rotation={rotation} ref={body}>
      {/* legs seated — short boxes */}
      <Box size={[0.4, 0.9, 0.4]} position={[-0.22, 1.4, 0.4]} color={C.espresso} />
      <Box size={[0.4, 0.9, 0.4]} position={[0.22, 1.4, 0.4]} color={C.espresso} />
      {/* seat level — torso */}
      <Box size={[1.0, 1.3, 0.6]} position={[0, 2.4, 0]} color={shirtColor} />
      {/* arms */}
      <Box size={[0.28, 1.0, 0.28]} position={[-0.6, 2.4, 0.2]} color={shirtColor} />
      <Box size={[0.28, 1.0, 0.28]} position={[0.6, 2.4, 0.2]} color={shirtColor} />
      {/* neck + head */}
      <Box size={[0.3, 0.2, 0.3]} position={[0, 3.2, 0]} color={C.milk} />
      <Box size={[0.75, 0.85, 0.75]} position={[0, 3.7, 0]} color={C.milk} />
      {/* hat */}
      <Box size={[0.85, 0.3, 0.85]} position={[0, 4.15, 0]} color={C.terracotta} />
      <Box size={[1.0, 0.1, 1.0]} position={[0, 4.02, 0]} color={C.terracottaDark} />
      {/* eyes */}
      <Box size={[0.08, 0.06, 0.04]} position={[-0.15, 3.75, 0.38]} color={C.espresso} />
      <Box size={[0.08, 0.06, 0.04]} position={[0.15, 3.75, 0.38]} color={C.espresso} />
    </group>
  );
}

export default function People() {
  return (
    <group>
      <Barista position={[-1, 0, -3.2]} />
      <Customer position={[-7, 0, 2.8]} rotation={[0, 0.3, 0]} shirtColor={C.sage} />
    </group>
  );
}
