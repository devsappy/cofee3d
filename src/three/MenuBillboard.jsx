import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import { C } from './palette.js';

const items = [
  { name: 'ESPRESSO',    price: '$3.50' },
  { name: 'FLAT WHITE',  price: '$5.25' },
  { name: 'HOUSE BRICK', price: '$7.00', highlight: true },
  { name: 'COLD BREW',   price: '$4.75' },
  { name: 'CORTADO',     price: '$4.50' },
  { name: 'DRIP',        price: '$3.75' },
];

function MenuCard({ item, position }) {
  const [hovered, setHovered] = useState(false);
  const innerRef = useRef();

  useFrame(() => {
    if (!innerRef.current) return;
    const targetZ = hovered ? 0.5 : 0;
    const targetScale = hovered ? 1.1 : 1;
    const cur = innerRef.current;
    cur.position.z += (targetZ - cur.position.z) * 0.22;
    const s = cur.scale.x + (targetScale - cur.scale.x) * 0.22;
    cur.scale.set(s, s, s);
  });

  const bg = hovered
    ? (item.highlight ? '#E68A4F' : '#E0A030')
    : (item.highlight ? C.terracotta : C.cream);

  return (
    <group
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      <group ref={innerRef}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[3.3, 1.0, 0.08]} />
          <meshLambertMaterial color={bg} flatShading />
        </mesh>
        <Text
          position={[0, 0.22, 0.06]}
          fontSize={0.22}
          color={C.espresso}
          anchorX="center"
          anchorY="middle"
          maxWidth={3}
          fontWeight={900}
        >
          {item.name}
        </Text>
        <Text
          position={[0, -0.26, 0.06]}
          fontSize={0.34}
          color={C.espresso}
          anchorX="center"
          anchorY="middle"
          fontWeight={900}
        >
          {item.price}
        </Text>
      </group>
    </group>
  );
}

function Frame() {
  // cleaner z-layering: frame body behind, trim clearly in front, cards further in front.
  // Z layers (local):
  //   frame body : z in [-0.30, 0.00]
  //   trim       : z in [ 0.03, 0.13]
  //   divider    : z in [ 0.19, 0.25]
  //   cards      : z in [ 0.20, 0.28] (different y from divider — no collision)
  //   title/text : z = 0.22+
  return (
    <group>
      {/* body */}
      <mesh position={[0, 0, -0.15]} castShadow receiveShadow>
        <boxGeometry args={[11, 3.6, 0.3]} />
        <meshLambertMaterial color={C.espresso} flatShading />
      </mesh>
      {/* terracotta trim */}
      <mesh position={[0, 1.78, 0.08]} castShadow>
        <boxGeometry args={[11.3, 0.25, 0.1]} />
        <meshLambertMaterial color={C.terracotta} flatShading />
      </mesh>
      <mesh position={[0, -1.78, 0.08]} castShadow>
        <boxGeometry args={[11.3, 0.25, 0.1]} />
        <meshLambertMaterial color={C.terracotta} flatShading />
      </mesh>
      <mesh position={[-5.5, 0, 0.08]} castShadow>
        <boxGeometry args={[0.25, 3.6, 0.1]} />
        <meshLambertMaterial color={C.terracotta} flatShading />
      </mesh>
      <mesh position={[5.5, 0, 0.08]} castShadow>
        <boxGeometry args={[0.25, 3.6, 0.1]} />
        <meshLambertMaterial color={C.terracotta} flatShading />
      </mesh>
      {/* divider under the title */}
      <mesh position={[0, 1.02, 0.22]}>
        <boxGeometry args={[10, 0.05, 0.06]} />
        <meshLambertMaterial color={C.terracotta} flatShading />
      </mesh>
    </group>
  );
}

function Chains() {
  // attach to actual ceiling line (y=9.4 world). Menu group is at y=7, so chain tops at y=2.4 local.
  // Menu frame top at y=1.8 local → chain spans y=1.8 to 2.4, length 0.6, centre 2.1.
  return (
    <group>
      <mesh position={[-4.2, 2.1, 0]} castShadow>
        <boxGeometry args={[0.12, 0.6, 0.12]} />
        <meshLambertMaterial color={C.espresso} flatShading />
      </mesh>
      <mesh position={[4.2, 2.1, 0]} castShadow>
        <boxGeometry args={[0.12, 0.6, 0.12]} />
        <meshLambertMaterial color={C.espresso} flatShading />
      </mesh>
      {/* small mounting plates where chain meets ceiling */}
      <mesh position={[-4.2, 2.4, 0]}>
        <boxGeometry args={[0.4, 0.08, 0.4]} />
        <meshLambertMaterial color={C.roast} flatShading />
      </mesh>
      <mesh position={[4.2, 2.4, 0]}>
        <boxGeometry args={[0.4, 0.08, 0.4]} />
        <meshLambertMaterial color={C.roast} flatShading />
      </mesh>
    </group>
  );
}

export default function MenuBillboard() {
  return (
    <group position={[0, 7, -4]}>
      <Chains />
      <Frame />

      {/* title */}
      <Text
        position={[0, 1.3, 0.22]}
        fontSize={0.34}
        color={C.cream}
        letterSpacing={0.08}
        anchorX="center"
        anchorY="middle"
        fontWeight={900}
      >
        BUILT FOR THE BAR
      </Text>

      {/* 6 interactive cards */}
      {items.map((item, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const x = -3.6 + col * 3.6;
        const y = 0.35 - row * 1.2;
        return <MenuCard key={item.name} item={item} position={[x, y, 0.24]} />;
      })}
    </group>
  );
}