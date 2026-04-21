import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import Box from './Box.jsx';
import { C } from './palette.js';

function DeliveryVan() {
  const group = useRef();
  // gently bob as if idling
  useFrame(() => {
    if (!group.current) return;
    const t = performance.now() / 1000;
    group.current.position.y = 0.55 + Math.sin(t * 6) * 0.015;
  });

  return (
    <group ref={group} position={[-10, 0.55, 18]} rotation={[0, Math.PI / 2, 0]}>
      {/* cargo box */}
      <Box size={[3.4, 2.8, 2.2]} position={[-0.8, 1.4, 0]} color={C.terracotta} />
      {/* cab */}
      <Box size={[2.0, 2.2, 2.2]} position={[1.5, 1.1, 0]} color={C.terracotta} />
      {/* roof separator */}
      <Box size={[5.6, 0.2, 2.4]} position={[0.2, 2.9, 0]} color={C.terracottaDark} />
      {/* windshield */}
      <Box size={[0.15, 1.1, 2.0]} position={[2.6, 1.5, 0]} color={C.dustyBlue} />
      <Box size={[1.4, 1.1, 0.15]} position={[1.6, 1.5, 1.05]} color={C.dustyBlue} />
      <Box size={[1.4, 1.1, 0.15]} position={[1.6, 1.5, -1.05]} color={C.dustyBlue} />
      {/* hood */}
      <Box size={[0.8, 0.5, 2.2]} position={[2.9, 0.65, 0]} color={C.terracottaDark} />
      {/* headlights */}
      <Box size={[0.15, 0.3, 0.3]} position={[3.35, 0.8, 0.8]} color={C.cream} />
      <Box size={[0.15, 0.3, 0.3]} position={[3.35, 0.8, -0.8]} color={C.cream} />
      {/* grill */}
      <Box size={[0.15, 0.5, 1.2]} position={[3.35, 0.35, 0]} color={C.espresso} />
      {/* wheels */}
      {[[-1.8, -1.1], [-1.8, 1.1], [2.2, -1.1], [2.2, 1.1]].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <Box size={[0.8, 0.8, 0.4]} position={[0, 0.4, 0]} color={C.espresso} />
          <Box size={[0.4, 0.4, 0.42]} position={[0, 0.4, 0]} color={C.steel} />
        </group>
      ))}
      {/* side logo block — cream box with espresso letter strips */}
      <Box size={[2.6, 1.4, 0.1]} position={[-0.8, 1.6, 1.15]} color={C.cream} />
      <Box size={[2.6, 1.4, 0.1]} position={[-0.8, 1.6, -1.15]} color={C.cream} />
      {/* letter marks on side */}
      {[0.6, 0.4, 0.6, 0.4, 0.6].map((h, i) => (
        <Box key={`letr-${i}`} size={[0.22, h, 0.02]} position={[-1.4 + i * 0.3, 1.6, 1.22]} color={C.espresso} />
      ))}
      {[0.6, 0.4, 0.6, 0.4, 0.6].map((h, i) => (
        <Box key={`letl-${i}`} size={[0.22, h, 0.02]} position={[-1.4 + i * 0.3, 1.6, -1.22]} color={C.espresso} />
      ))}
      {/* bumpers */}
      <Box size={[0.25, 0.3, 2.3]} position={[3.4, 0.2, 0]} color={C.espresso} />
      <Box size={[0.25, 0.3, 2.3]} position={[-2.6, 0.2, 0]} color={C.espresso} />
    </group>
  );
}

function StreetLamp({ position }) {
  return (
    <group position={position}>
      {/* base */}
      <Box size={[0.6, 0.4, 0.6]} position={[0, 0.2, 0]} color={C.slate} />
      {/* pole */}
      <Box size={[0.2, 6.2, 0.2]} position={[0, 3.3, 0]} color={C.slate} />
      {/* arm */}
      <Box size={[1.4, 0.2, 0.2]} position={[-0.8, 6.3, 0]} color={C.slate} />
      {/* lamp head */}
      <Box size={[0.9, 0.4, 0.9]} position={[-1.4, 6.1, 0]} color={C.espresso} />
      {/* bulb */}
      <Box size={[0.5, 0.2, 0.5]} position={[-1.4, 5.85, 0]} color={C.windowLight} castShadow={false} />
      {/* flag / banner */}
      <Box size={[0.05, 1.4, 0.7]} position={[0.15, 4.5, 0]} color={C.terracotta} />
    </group>
  );
}

function Bench({ position, rotation }) {
  return (
    <group position={position} rotation={rotation}>
      {/* seat */}
      <Box size={[3.2, 0.2, 0.8]} position={[0, 0.8, 0]} color={C.roast} />
      {/* slats gap fake — dark stripe on top */}
      <Box size={[3.2, 0.05, 0.1]} position={[0, 0.93, 0]} color={C.roastDark} />
      {/* back */}
      <Box size={[3.2, 1.2, 0.15]} position={[0, 1.5, -0.35]} color={C.roast} />
      {/* legs */}
      <Box size={[0.25, 0.8, 0.8]} position={[-1.4, 0.4, 0]} color={C.espresso} />
      <Box size={[0.25, 0.8, 0.8]} position={[1.4, 0.4, 0]} color={C.espresso} />
    </group>
  );
}

function Planter({ position, color = C.roast }) {
  return (
    <group position={position}>
      <Box size={[1.4, 1.0, 1.4]} position={[0, 0.5, 0]} color={color} />
      <Box size={[1.5, 0.15, 1.5]} position={[0, 1.05, 0]} color={C.roastDark} />
      {/* boxy plant — stacked cubes in sage */}
      <Box size={[0.45, 0.45, 0.45]} position={[-0.3, 1.3, 0.1]} color={C.leaf} />
      <Box size={[0.55, 0.45, 0.55]} position={[0.1, 1.55, -0.1]} color={C.leaf} />
      <Box size={[0.35, 0.35, 0.35]} position={[0.35, 1.9, 0.15]} color={C.leafDark} />
      <Box size={[0.4, 0.4, 0.4]} position={[-0.15, 2.0, -0.2]} color={C.leaf} />
      <Box size={[0.3, 0.8, 0.3]} position={[0, 1.7, 0]} color={C.roastDark} />
    </group>
  );
}

function TrashBin({ position }) {
  return (
    <group position={position}>
      <Box size={[1.1, 1.6, 1.1]} position={[0, 0.8, 0]} color={C.slate} />
      <Box size={[1.2, 0.2, 1.2]} position={[0, 1.7, 0]} color={C.espresso} />
      <Box size={[0.6, 0.1, 0.6]} position={[0, 1.8, 0]} color={C.asphalt} />
      <Box size={[1.0, 0.2, 1.0]} position={[0, 0.3, 0]} color={C.asphalt} />
      {/* RECYCLE label */}
      <Box size={[0.7, 0.4, 0.02]} position={[0, 0.9, 0.56]} color={C.cream} />
    </group>
  );
}

function Bike({ position, rotation, color = C.sage }) {
  return (
    <group position={position} rotation={rotation}>
      {/* wheels */}
      <Box size={[0.9, 0.9, 0.12]} position={[-0.9, 0.45, 0]} color={C.espresso} />
      <Box size={[0.9, 0.9, 0.12]} position={[0.9, 0.45, 0]} color={C.espresso} />
      {/* frame */}
      <Box size={[1.6, 0.12, 0.12]} position={[0, 0.9, 0]} color={color} />
      <Box size={[0.12, 0.9, 0.12]} position={[-0.7, 0.6, 0]} color={color} />
      <Box size={[0.12, 1.1, 0.12]} position={[0.5, 0.7, 0]} color={color} />
      {/* seat */}
      <Box size={[0.5, 0.12, 0.25]} position={[-0.7, 1.25, 0]} color={C.espresso} />
      {/* handlebar */}
      <Box size={[0.15, 0.5, 0.12]} position={[0.5, 1.35, 0]} color={color} />
      <Box size={[0.8, 0.12, 0.12]} position={[0.5, 1.55, 0]} color={C.espresso} />
    </group>
  );
}

function BikeRack({ position }) {
  return (
    <group position={position}>
      <Box size={[2.8, 0.15, 0.15]} position={[0, 0.9, 0]} color={C.slate} />
      <Box size={[0.15, 0.9, 0.15]} position={[-1.3, 0.45, 0]} color={C.slate} />
      <Box size={[0.15, 0.9, 0.15]} position={[1.3, 0.45, 0]} color={C.slate} />
    </group>
  );
}

function MascotCupPedestal() {
  // giant block cup on a terracotta pedestal outside the shop
  const group = useRef();
  useFrame(() => {
    const t = performance.now() / 1000;
    if (group.current) group.current.rotation.y = Math.sin(t * 0.3) * 0.12;
  });

  return (
    <group position={[5.5, 0, 8]}>
      {/* pedestal */}
      <Box size={[2.2, 1.8, 2.2]} position={[0, 0.9, 0]} color={C.terracotta} />
      <Box size={[2.4, 0.2, 2.4]} position={[0, 1.9, 0]} color={C.terracottaDark} />
      <Box size={[2.6, 0.3, 2.6]} position={[0, 0.15, 0]} color={C.espresso} />
      {/* plaque */}
      <Box size={[1.2, 0.4, 0.08]} position={[0, 0.9, 1.12]} color={C.cream} />

      {/* cup */}
      <group ref={group} position={[0, 2.0, 0]}>
        <Box size={[1.8, 1.8, 1.8]} position={[0, 0.9, 0]} color={C.cream} />
        <Box size={[1.5, 0.12, 1.5]} position={[0, 1.82, 0]} color={C.bean} />
        <Box size={[1.95, 0.15, 1.95]} position={[0, 1.88, 0]} color={C.terracotta} />
        {/* handle */}
        <Box size={[0.2, 0.9, 0.5]} position={[1.1, 1.15, 0]} color={C.cream} />
        <Box size={[0.5, 0.2, 0.5]} position={[1.25, 1.5, 0]} color={C.cream} />
        <Box size={[0.5, 0.2, 0.5]} position={[1.25, 0.8, 0]} color={C.cream} />
      </group>
    </group>
  );
}

export default function StreetFurniture() {
  return (
    <group>
      <DeliveryVan />
      <StreetLamp position={[-15, 0, 10.5]} />
      <Bench position={[-5, 0, 7]} rotation={[0, 0, 0]} />
      <Planter position={[9, 0, 2.4]} color={C.roast} />
      <Planter position={[14, 0, 2.4]} color={C.roast} />
    </group>
  );
}
