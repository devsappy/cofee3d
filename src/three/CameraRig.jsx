import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useScrollRef } from '../hooks/useScroll.jsx';

// Weighted path. t ∈ [0,1] = global page scroll.
// Menu zoom-in plateau = t 0.38-0.48, then pull back for DOM reveal.
const path = [
  { t: 0.00, pos: new THREE.Vector3(22, 9, 26),   look: new THREE.Vector3(0, 4, 0) },
  { t: 0.14, pos: new THREE.Vector3(14, 7, 18),   look: new THREE.Vector3(2, 4, 2) },
  { t: 0.24, pos: new THREE.Vector3(6,  6, 10),   look: new THREE.Vector3(0, 5, -2) },
  { t: 0.32, pos: new THREE.Vector3(0,  7, 6),    look: new THREE.Vector3(0, 7, -4) },   // menu framed
  { t: 0.40, pos: new THREE.Vector3(0,  7, 1.5),  look: new THREE.Vector3(0, 7, -4) },   // zoomed in
  { t: 0.48, pos: new THREE.Vector3(0,  7, 1.5),  look: new THREE.Vector3(0, 7, -4) },   // hold
  { t: 0.58, pos: new THREE.Vector3(6,  7, 6),    look: new THREE.Vector3(0, 5, -4) },   // start pull-back
  { t: 0.68, pos: new THREE.Vector3(14, 8, 14),   look: new THREE.Vector3(0, 4, -2) },   // wide interior
  { t: 0.85, pos: new THREE.Vector3(20, 9, 22),   look: new THREE.Vector3(0, 4, 0) },
  { t: 1.00, pos: new THREE.Vector3(22, 10, 26),  look: new THREE.Vector3(0, 4, 0) },
];

function samplePath(t, outPos, outLook) {
  // Clamp
  if (t <= path[0].t) { outPos.copy(path[0].pos); outLook.copy(path[0].look); return; }
  const last = path[path.length - 1];
  if (t >= last.t) { outPos.copy(last.pos); outLook.copy(last.look); return; }
  for (let i = 0; i < path.length - 1; i++) {
    const a = path[i];
    const b = path[i + 1];
    if (t >= a.t && t <= b.t) {
      const span = b.t - a.t;
      const k = span > 0 ? (t - a.t) / span : 0;
      const ease = k * k * (3 - 2 * k);
      outPos.copy(a.pos).lerp(b.pos, ease);
      outLook.copy(a.look).lerp(b.look, ease);
      return;
    }
  }
}

export default function CameraRig() {
  const { camera } = useThree();
  const scroll = useScrollRef();
  const tmpPos = useRef(new THREE.Vector3()).current;
  const tmpLook = useRef(new THREE.Vector3()).current;

  useFrame(() => {
    if (!scroll) return;
    const s = scroll.current;

    s.current += (s.target - s.current) * 0.055;
    s.mouseX += (s.mtx - s.mouseX) * 0.05;
    s.mouseY += (s.mty - s.mouseY) * 0.05;

    samplePath(s.current, tmpPos, tmpLook);

    camera.position.set(
      tmpPos.x + s.mouseX * 0.8,
      tmpPos.y - s.mouseY * 0.5,
      tmpPos.z
    );
    camera.lookAt(tmpLook);
  });

  return null;
}