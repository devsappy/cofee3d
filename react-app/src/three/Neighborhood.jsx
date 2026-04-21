import Box from './Box.jsx';
import { C } from './palette.js';

function WindowRow({ y, xStart, count, step, color = C.windowLight, z = 0 }) {
  const arr = [];
  for (let i = 0; i < count; i++) {
    arr.push(
      <Box
        key={`w-${y}-${i}`}
        size={[0.9, 1.2, 0.1]}
        position={[xStart + i * step, y, z]}
        color={color}
        castShadow={false}
      />
    );
  }
  return <group>{arr}</group>;
}

function LeftNeighbor() {
  // tall brick building — bookstore / apartments
  return (
    <group position={[-19, 0, -3]}>
      {/* base wall */}
      <Box size={[8, 16, 10]} position={[0, 8, 0]} color={C.brick} />
      {/* shadow band */}
      <Box size={[8.2, 0.6, 10.2]} position={[0, 0.4, 0]} color={C.brickDark} />
      {/* roof trim */}
      <Box size={[9, 0.8, 11]} position={[0, 16.4, 0]} color={C.espresso} />
      {/* top parapet */}
      <Box size={[7, 1.2, 9]} position={[0, 17.2, 0]} color={C.brickDark} />
      {/* storefront (facing street) */}
      <Box size={[7.6, 4.0, 0.4]} position={[0, 2.3, 5.0]} color={C.espresso} />
      <Box size={[2.2, 2.8, 0.15]} position={[-2.0, 2.3, 5.15]} color={C.windowLight} />
      <Box size={[2.2, 2.8, 0.15]} position={[2.0, 2.3, 5.15]} color={C.windowLight} />
      <Box size={[1.0, 3.0, 0.15]} position={[0, 2.4, 5.15]} color={C.paper} />
      {/* door knob */}
      <Box size={[0.15, 0.15, 0.15]} position={[0.35, 2.4, 5.22]} color={C.mustard} />
      {/* sign */}
      <Box size={[5, 0.9, 0.25]} position={[0, 5.1, 5.15]} color={C.mustard} />
      <Box size={[5.2, 0.2, 0.4]} position={[0, 5.6, 5.12]} color={C.espresso} />
      <Box size={[5.2, 0.2, 0.4]} position={[0, 4.6, 5.12]} color={C.espresso} />
      {/* letter blocks on sign */}
      {[0.5, 0.3, 0.5, 0.5, 0.3, 0.5].map((h, i) => (
        <Box key={i} size={[0.4, h, 0.05]} position={[-1.8 + i * 0.7, 5.1, 5.3]} color={C.espresso} />
      ))}

      {/* window rows on upper floors */}
      <WindowRow y={7.0}  xStart={-2.4} count={4} step={1.6} z={5.05} />
      <WindowRow y={9.8}  xStart={-2.4} count={4} step={1.6} z={5.05} />
      <WindowRow y={12.6} xStart={-2.4} count={4} step={1.6} z={5.05} />

      {/* fire escape */}
      <Box size={[0.15, 11, 0.15]} position={[-3.0, 8.5, 5.8]} color={C.slate} />
      <Box size={[0.15, 11, 0.15]} position={[3.0, 8.5, 5.8]} color={C.slate} />
      <Box size={[6.3, 0.15, 0.9]} position={[0, 6.2, 5.9]} color={C.slate} />
      <Box size={[6.3, 0.15, 0.9]} position={[0, 9.0, 5.9]} color={C.slate} />
      <Box size={[6.3, 0.15, 0.9]} position={[0, 11.8, 5.9]} color={C.slate} />

      {/* rooftop water tank */}
      <Box size={[1.8, 2.4, 1.8]} position={[2, 19.4, -2]} color={C.roast} />
      <Box size={[2.2, 0.4, 2.2]} position={[2, 20.7, -2]} color={C.roastDark} />
      <Box size={[0.3, 2, 0.3]} position={[2, 19, -3.2]} color={C.slate} />
    </group>
  );
}

function RightNeighbor() {
  // laundromat / deli — shorter, sage + cream
  return (
    <group position={[19, 0, -3]}>
      <Box size={[8, 11, 10]} position={[0, 5.5, 0]} color={C.sage} />
      <Box size={[8.2, 0.6, 10.2]} position={[0, 0.4, 0]} color={C.sageDark} />
      <Box size={[9, 0.8, 11]} position={[0, 11.4, 0]} color={C.espresso} />
      <Box size={[7, 1.2, 9]} position={[0, 12.2, 0]} color={C.sageDark} />

      {/* storefront */}
      <Box size={[7.6, 3.8, 0.4]} position={[0, 2.2, 5.0]} color={C.espresso} />
      <Box size={[2.8, 2.4, 0.15]} position={[-2.0, 2.2, 5.15]} color={C.windowLight} />
      <Box size={[2.8, 2.4, 0.15]} position={[2.0, 2.2, 5.15]} color={C.windowLight} />
      <Box size={[1.0, 2.8, 0.15]} position={[0, 2.3, 5.15]} color={C.paper} />

      {/* awning — striped solid blocks (no gradient) */}
      {Array.from({ length: 6 }).map((_, i) => (
        <Box
          key={i}
          size={[1.2, 0.6, 1.4]}
          position={[-3 + i * 1.2, 4.6, 5.5]}
          color={i % 2 === 0 ? C.cream : C.terracotta}
        />
      ))}

      {/* sign */}
      <Box size={[5, 0.9, 0.25]} position={[0, 6.0, 5.15]} color={C.cream} />
      {[0.5, 0.4, 0.5, 0.4, 0.5, 0.4, 0.5].map((h, i) => (
        <Box key={i} size={[0.35, h, 0.05]} position={[-1.9 + i * 0.62, 6.0, 5.3]} color={C.espresso} />
      ))}

      <WindowRow y={8.0}  xStart={-2.4} count={4} step={1.6} z={5.05} />
      <WindowRow y={10.5} xStart={-2.4} count={4} step={1.6} z={5.05} />

      {/* chimney */}
      <Box size={[1.2, 2.0, 1.2]} position={[-2, 13, -2]} color={C.brickDark} />
    </group>
  );
}

function SkylineBack() {
  // far background skyline — simple flat blocks, no shadow, very flat
  const blocks = [];
  const defs = [
    { x: -40, y: 12, w: 8,  h: 24, c: C.espresso },
    { x: -32, y: 10, w: 7,  h: 20, c: C.roastDark },
    { x: -26, y: 14, w: 6,  h: 28, c: C.slate },
    { x: -20, y: 11, w: 10, h: 22, c: C.espresso },
    { x: -12, y: 9,  w: 7,  h: 18, c: C.roastDark },
    { x: -5,  y: 13, w: 9,  h: 26, c: C.slate },
    { x: 5,   y: 10, w: 7,  h: 20, c: C.roastDark },
    { x: 13,  y: 12, w: 8,  h: 24, c: C.espresso },
    { x: 21,  y: 9,  w: 6,  h: 18, c: C.slate },
    { x: 28,  y: 11, w: 9,  h: 22, c: C.roastDark },
    { x: 36,  y: 10, w: 7,  h: 20, c: C.espresso },
  ];

  defs.forEach((d, i) => {
    blocks.push(
      <Box key={`sk-${i}`} size={[d.w, d.h, 3]} position={[d.x, d.h / 2, -28]} color={d.c} castShadow={false} receiveShadow={false} />
    );
    // a few cream "window" squares
    const wc = Math.floor((d.w - 1) / 1.2);
    const rows = Math.floor((d.h - 4) / 2);
    for (let r = 0; r < rows; r++) {
      for (let w = 0; w < wc; w++) {
        if (((r + w + i) * 7) % 5 === 0) continue;
        blocks.push(
          <Box
            key={`sk-w-${i}-${r}-${w}`}
            size={[0.5, 0.7, 0.1]}
            position={[d.x - d.w / 2 + 0.8 + w * 1.2, 2 + r * 2, -26.45]}
            color={C.windowLight}
            castShadow={false}
            receiveShadow={false}
          />
        );
      }
    }
  });

  return <group>{blocks}</group>;
}

function Sun() {
  // a big flat box "sun" behind the skyline — still flat, no gradient
  return (
    <group>
      <Box size={[10, 10, 0.2]} position={[-18, 22, -32]} color={C.terracotta} castShadow={false} receiveShadow={false} />
      <Box size={[12, 0.6, 0.3]} position={[-18, 17.5, -31.9]} color={C.mustard} castShadow={false} receiveShadow={false} />
      <Box size={[12, 0.6, 0.3]} position={[-18, 19, -31.9]} color={C.mustard} castShadow={false} receiveShadow={false} />
      <Box size={[12, 0.6, 0.3]} position={[-18, 20.5, -31.9]} color={C.mustard} castShadow={false} receiveShadow={false} />
    </group>
  );
}

export default function Neighborhood() {
  return (
    <group>
      <SkylineBack />
      <Sun />
      <LeftNeighbor />
      <RightNeighbor />
    </group>
  );
}
