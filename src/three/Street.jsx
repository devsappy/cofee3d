import Box from './Box.jsx';
import { C } from './palette.js';

export default function Street() {
  const sidewalkTiles = [];
  for (let x = -24; x <= 24; x += 4) {
    for (let z = 3; z <= 10; z += 4) {
      sidewalkTiles.push(
        <Box
          key={`sw-${x}-${z}`}
          size={[3.8, 0.06, 3.8]}
          position={[x, 0.06, z]}
          color={(x + z) % 8 === 0 ? C.concreteDark : C.concrete}
          castShadow={false}
        />
      );
    }
  }

  const crosswalk = [];
  for (let i = 0; i < 8; i++) {
    crosswalk.push(
      <Box
        key={`cross-${i}`}
        size={[1.1, 0.04, 3]}
        position={[-6 + i * 1.8, 0.04, 14]}
        color={C.asphaltLine}
        castShadow={false}
      />
    );
  }

  const dashes = [];
  for (let x = -30; x <= 30; x += 6) {
    dashes.push(
      <Box
        key={`dash-${x}`}
        size={[3, 0.05, 0.4]}
        position={[x, 0.05, 18]}
        color={C.asphaltLine}
        castShadow={false}
      />
    );
  }

  return (
    <group>
      {/* sidewalk base */}
      <Box size={[70, 0.1, 10]} position={[0, 0.02, 6.5]} color={C.concreteDark} castShadow={false} />
      {sidewalkTiles}

      {/* curb */}
      <Box size={[70, 0.35, 0.6]} position={[0, 0.18, 11.5]} color={C.concrete} castShadow={false} />

      {/* road */}
      <Box size={[70, 0.2, 12]} position={[0, -0.05, 18]} color={C.asphalt} castShadow={false} />

      {/* dashed center line */}
      {dashes}

      {/* crosswalk */}
      {crosswalk}

      {/* far curb + far sidewalk */}
      <Box size={[70, 0.35, 0.6]} position={[0, 0.18, 24.5]} color={C.concrete} castShadow={false} />
      <Box size={[70, 0.1, 6]} position={[0, 0.02, 28]} color={C.concreteDark} castShadow={false} />
    </group>
  );
}
