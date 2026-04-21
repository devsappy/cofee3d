import Box from './Box.jsx';
import { C } from './palette.js';

function Ground() {
  const tiles = [];
  for (let x = -8; x <= 8; x += 4) {
    for (let z = -8; z <= 8; z += 4) {
      if ((x + z) % 8 === 0) continue;
      tiles.push(
        <Box
          key={`${x}-${z}`}
          size={[3.6, 0.05, 3.6]}
          position={[x, 0.05, z]}
          color={C.milk}
          castShadow={false}
        />
      );
    }
  }
  return (
    <group>
      <Box size={[80, 0.6, 80]} position={[0, -0.3, 0]} color={C.paper} castShadow={false} />
      {tiles}
    </group>
  );
}

function Shell() {
  const awning = [];
  for (let i = 0; i < 8; i++) {
    const c = i % 2 === 0 ? C.terracotta : C.cream;
    awning.push(<Box key={`aw-${i}`} size={[3, 0.5, 1.4]} position={[-10.5 + i * 3, 9.3, -6.3]} color={c} />);
  }

  const shelves = [];
  for (let row = 0; row < 2; row++) {
    const y = 4 + row * 2.2;
    shelves.push(<Box key={`shelf-${row}`} size={[16, 0.25, 1.2]} position={[0, y, -7.4]} color={C.roast} />);
    for (let i = 0; i < 6; i++) {
      const bagColor = [C.roast, C.terracotta, C.sage, C.roastDark][i % 4];
      shelves.push(
        <Box key={`bag-${row}-${i}`} size={[1.6, 1.6, 0.9]} position={[-6.5 + i * 2.6, y + 0.95, -7.3]} color={bagColor} />
      );
      shelves.push(
        <Box key={`label-${row}-${i}`} size={[0.8, 0.5, 0.05]} position={[-6.5 + i * 2.6, y + 1.0, -6.84]} color={C.cream} />
      );
    }
  }

  return (
    <group>
      <Box size={[24, 10, 0.8]} position={[0, 5, -8]} color={C.espresso} />
      <Box size={[0.8, 10, 12]} position={[-12, 5, -2]} color={C.espresso} />
      <Box size={[0.8, 10, 6]} position={[12, 5, -5]} color={C.espresso} />
      <Box size={[28, 0.8, 2]} position={[0, 10, -7]} color={C.espresso} />
      {awning}
      {shelves}
      <Box size={[0.6, 7, 0.6]} position={[11.6, 3.5, 1.2]} color={C.terracotta} />
      <Box size={[0.6, 7, 0.6]} position={[11.6, 3.5, -3.2]} color={C.terracotta} />
      <Box size={[1.2, 0.6, 4.8]} position={[11.6, 7.1, -1]} color={C.terracotta} />
    </group>
  );
}

function Counter() {
  const cups = [];
  for (let i = 0; i < 4; i++) cups.push(<Box key={`c1-${i}`} size={[0.7, 0.18, 0.7]} position={[4.8, 2.55 + i * 0.18, -4]} color={C.cream} />);
  for (let i = 0; i < 3; i++) cups.push(<Box key={`c2-${i}`} size={[0.7, 0.18, 0.7]} position={[5.7, 2.55 + i * 0.18, -4]} color={C.cream} />);

  return (
    <group>
      <Box size={[14, 2.2, 2.4]} position={[0, 1.1, -4]} color={C.roast} />
      <Box size={[14.4, 0.3, 2.8]} position={[0, 2.35, -4]} color={C.cream} />
      <Box size={[14.1, 0.4, 0.05]} position={[0, 0.5, -2.82]} color={C.terracotta} />

      {/* espresso machine */}
      <group position={[-3, 2.5, -4]}>
        <Box size={[3.6, 1.4, 1.6]} position={[0, 0.7, 0]} color={C.espresso} />
        <Box size={[3.8, 0.3, 1.7]} position={[0, 1.55, 0]} color={C.terracotta} />
        <Box size={[0.8, 0.3, 0.3]} position={[-1.0, 0.3, 0.9]} color={C.steel} />
        <Box size={[0.8, 0.3, 0.3]} position={[1.0, 0.3, 0.9]} color={C.steel} />
        <Box size={[0.15, 0.6, 0.15]} position={[-1.0, 0.75, 0.85]} color={C.steel} />
        <Box size={[0.15, 0.6, 0.15]} position={[1.0, 0.75, 0.85]} color={C.steel} />
        <Box size={[0.3, 0.3, 0.3]} position={[0, 0.45, 0.85]} color={C.terracotta} />
      </group>

      {/* grinder */}
      <group position={[2.4, 2.5, -4]}>
        <Box size={[1.2, 2.0, 1.2]} position={[0, 1.0, 0]} color={C.espresso} />
        <Box size={[0.8, 0.8, 0.8]} position={[0, 2.35, 0]} color={C.steel} />
        <Box size={[0.3, 1.0, 0.3]} position={[0, 3.3, 0]} color={C.steel} />
      </group>

      {cups}

      {/* scale */}
      <Box size={[0.8, 0.15, 0.6]} position={[0, 2.55, -3.2]} color={C.espresso} />
      <Box size={[0.3, 0.05, 0.15]} position={[0, 2.64, -2.95]} color={C.terracotta} />

      {/* till */}
      <Box size={[1.4, 1.0, 1.0]} position={[-5.4, 2.95, -4]} color={C.terracotta} />
      <Box size={[1.2, 0.15, 0.9]} position={[-5.4, 3.53, -4]} color={C.espresso} />
    </group>
  );
}

function MenuBoard({ position }) {
  const lines = [];
  for (let i = 0; i < 4; i++) {
    lines.push(<Box key={`l-${i}`} size={[6.4, 0.18, 0.05]} position={[0, 1.0 - i * 0.55, 0.18]} color={C.cream} />);
  }
  for (let i = 0; i < 4; i++) {
    const w = 0.6 + (i % 3) * 0.2;
    lines.push(<Box key={`p-${i}`} size={[w, 0.18, 0.05]} position={[2.8, 1.0 - i * 0.55, 0.18]} color={C.terracotta} />);
  }
  return (
    <group position={position}>
      <Box size={[8, 3.2, 0.3]} position={[0, 0, 0]} color={C.espresso} />
      {lines}
    </group>
  );
}

function Sign() {
  const letters = [0.8, 0.4, 0.8, 0.8, 0.4, 0.8, 0.8];
  return (
    <group position={[0, 8.2, -7.55]}>
      <Box size={[7, 1.6, 0.3]} position={[0, 0, 0]} color={C.terracotta} />
      <Box size={[7.4, 0.25, 0.5]} position={[0, 0.9, 0]} color={C.espresso} />
      <Box size={[7.4, 0.25, 0.5]} position={[0, -0.9, 0]} color={C.espresso} />
      {letters.map((h, i) => (
        <Box key={i} size={[0.5, h, 0.05]} position={[-2.4 + i * 0.8, 0, 0.18]} color={C.espresso} />
      ))}
    </group>
  );
}

function HangingLights() {
  const items = [];
  for (let i = 0; i < 5; i++) {
    items.push(<Box key={`cord-${i}`} size={[0.08, 2, 0.08]} position={[-8 + i * 4, 8.5, 1]} color={C.espresso} />);
    items.push(<Box key={`bulb-${i}`} size={[0.5, 0.5, 0.5]} position={[-8 + i * 4, 7.2, 1]} color={C.terracotta} />);
  }
  return <group>{items}</group>;
}

function Table({ position, color = C.roast }) {
  return (
    <group position={position}>
      <Box size={[2.2, 0.25, 2.2]} position={[0, 1.4, 0]} color={color} />
      <Box size={[0.25, 1.4, 0.25]} position={[0.9, 0.7, 0.9]} color={C.espresso} />
      <Box size={[0.25, 1.4, 0.25]} position={[-0.9, 0.7, 0.9]} color={C.espresso} />
      <Box size={[0.25, 1.4, 0.25]} position={[0.9, 0.7, -0.9]} color={C.espresso} />
      <Box size={[0.25, 1.4, 0.25]} position={[-0.9, 0.7, -0.9]} color={C.espresso} />
      <Box size={[0.6, 0.5, 0.6]} position={[0.3, 1.8, -0.2]} color={C.cream} />
      <Box size={[0.5, 0.05, 0.5]} position={[0.3, 2.07, -0.2]} color={C.bean} />
    </group>
  );
}

function Chair({ position, rotationY = 0, color = C.terracotta }) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <Box size={[1.0, 0.2, 1.0]} position={[0, 1.2, 0]} color={color} />
      <Box size={[0.2, 1.2, 0.2]} position={[0.4, 0.6, 0.4]} color={C.espresso} />
      <Box size={[0.2, 1.2, 0.2]} position={[-0.4, 0.6, 0.4]} color={C.espresso} />
      <Box size={[0.2, 1.2, 0.2]} position={[0.4, 0.6, -0.4]} color={C.espresso} />
      <Box size={[0.2, 1.2, 0.2]} position={[-0.4, 0.6, -0.4]} color={C.espresso} />
      <Box size={[1.0, 1.0, 0.15]} position={[0, 1.8, -0.45]} color={color} />
    </group>
  );
}

function AFrame() {
  return (
    <group position={[2, 0, 9]} rotation={[0, -0.3, 0]}>
      <Box size={[1.4, 2.0, 0.12]} position={[0, 1.0, 0]} color={C.espresso} />
      <Box size={[1.2, 0.4, 0.15]} position={[0, 1.4, 0.08]} color={C.cream} />
      <Box size={[1.0, 0.15, 0.15]} position={[0, 0.9, 0.08]} color={C.terracotta} />
      <Box size={[0.6, 0.15, 0.15]} position={[-0.2, 0.6, 0.08]} color={C.cream} />
    </group>
  );
}

function Plant({ position, scale = 1, potColor = C.roast }) {
  return (
    <group position={position} scale={scale}>
      <Box size={[0.7, 0.7, 0.7]} position={[0, 0.35, 0]} color={potColor} />
      <Box size={[0.75, 0.08, 0.75]} position={[0, 0.75, 0]} color={C.roastDark} />
      <Box size={[0.45, 0.45, 0.45]} position={[0, 1.0, 0]} color={C.leaf} />
      <Box size={[0.35, 0.5, 0.35]} position={[-0.12, 1.35, 0.05]} color={C.leaf} />
      <Box size={[0.3, 0.4, 0.3]} position={[0.15, 1.5, -0.1]} color={C.leafDark} />
      <Box size={[0.25, 0.25, 0.25]} position={[0, 1.75, 0.1]} color={C.leaf} />
    </group>
  );
}

function Chalkboard({ position }) {
  // boxy chalkboard wall piece with "menu lines"
  const lines = [];
  for (let i = 0; i < 5; i++) {
    lines.push(
      <Box
        key={`ch-${i}`}
        size={[2.8, 0.1, 0.03]}
        position={[-0.2, 0.8 - i * 0.35, 0.1]}
        color={i === 0 ? C.terracotta : C.cream}
      />
    );
  }
  for (let i = 0; i < 5; i++) {
    lines.push(
      <Box
        key={`chp-${i}`}
        size={[0.4 + (i % 2) * 0.2, 0.1, 0.03]}
        position={[1.2, 0.8 - i * 0.35, 0.1]}
        color={C.mustard}
      />
    );
  }
  return (
    <group position={position}>
      {/* frame */}
      <Box size={[3.8, 2.4, 0.18]} position={[0, 0, 0]} color={C.roast} />
      {/* board */}
      <Box size={[3.4, 2.0, 0.08]} position={[0, 0, 0.08]} color={C.slate} />
      {lines}
      {/* title bar */}
      <Box size={[3.0, 0.22, 0.04]} position={[0, 1.1, 0.13]} color={C.terracotta} />
    </group>
  );
}

function Syphon({ position }) {
  return (
    <group position={position}>
      {/* base */}
      <Box size={[0.5, 0.15, 0.5]} position={[0, 0.08, 0]} color={C.espresso} />
      {/* stand */}
      <Box size={[0.08, 0.7, 0.08]} position={[0.2, 0.45, 0]} color={C.slate} />
      {/* lower bulb */}
      <Box size={[0.45, 0.45, 0.45]} position={[0, 0.55, 0]} color={C.bean} />
      {/* tube */}
      <Box size={[0.1, 0.4, 0.1]} position={[0, 0.95, 0]} color={C.steel} />
      {/* upper vessel */}
      <Box size={[0.5, 0.55, 0.5]} position={[0, 1.35, 0]} color={C.milk} />
      <Box size={[0.3, 0.1, 0.3]} position={[0, 1.68, 0]} color={C.roast} />
    </group>
  );
}

function CeilingSlats() {
  // ceiling wooden slats for depth (inside shop)
  const slats = [];
  for (let i = 0; i < 6; i++) {
    slats.push(<Box key={`cs-${i}`} size={[16, 0.18, 0.5]} position={[0, 9.4, -6 + i * 1.2]} color={C.roast} castShadow={false} />);
  }
  return <group>{slats}</group>;
}

function WindowFrame() {
  // a big front window frame on the shop (looking in from outside)
  return (
    <group>
      {/* glass pane (subtle transparent via color only; still flat) */}
      <Box size={[8, 5.5, 0.1]} position={[4, 4.5, 1.6]} color={C.windowLight} receiveShadow={false} />
      {/* mullions */}
      <Box size={[0.25, 5.8, 0.2]} position={[4, 4.5, 1.7]} color={C.espresso} />
      <Box size={[8.2, 0.25, 0.2]} position={[4, 4.5, 1.7]} color={C.espresso} />
      <Box size={[8.5, 0.4, 0.3]} position={[4, 7.3, 1.6]} color={C.espresso} />
      <Box size={[8.5, 0.4, 0.3]} position={[4, 1.7, 1.6]} color={C.espresso} />
      <Box size={[0.4, 5.8, 0.3]} position={[-0.1, 4.5, 1.6]} color={C.espresso} />
      <Box size={[0.4, 5.8, 0.3]} position={[8.1, 4.5, 1.6]} color={C.espresso} />
      {/* painted logo on glass */}
      <Box size={[2.6, 0.3, 0.05]} position={[4, 5.6, 1.72]} color={C.espresso} />
      <Box size={[2.6, 0.3, 0.05]} position={[4, 3.4, 1.72]} color={C.espresso} />
    </group>
  );
}

export default function Shop() {
  return (
    <group>
      <Ground />
      <Shell />
      <CeilingSlats />
      <Counter />
      <MenuBoard position={[-4, 7.2, -7.55]} />
      <MenuBoard position={[4, 7.2, -7.55]} />
      <Sign />
      <HangingLights />

      {/* interior decor */}
      <Chalkboard position={[-10.5, 5.5, -2]} />
      <Syphon position={[4.2, 2.55, -4]} />
      <Plant position={[-10, 0, 1]} scale={1.4} potColor={C.terracotta} />

      {/* seating */}
      <Table position={[-7, 0, 4]} />
      <Chair position={[-7, 0, 6]} rotationY={Math.PI} />
      <Chair position={[-7, 0, 2]} />
      <Chair position={[-8.6, 0, 4]} rotationY={Math.PI / 2} />
      <Table position={[7, 0, 5]} color={C.sage} />
      <Chair position={[8.5, 0, 5]} rotationY={Math.PI / 2} color={C.sage} />
      <Chair position={[7, 0, 6.8]} rotationY={Math.PI} color={C.cream} />

      <AFrame />
    </group>
  );
}
