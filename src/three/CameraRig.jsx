import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useScrollRef } from '../hooks/useScroll.jsx';

// 7-waypoint path: street wide → storefront → threshold → interior → counter → machine → menu board
const path = [
  { pos: new THREE.Vector3(22, 9, 26),   look: new THREE.Vector3(0, 4, 0) },   // street wide
  { pos: new THREE.Vector3(14, 6, 20),   look: new THREE.Vector3(2, 4, 2) },   // approach storefront
  { pos: new THREE.Vector3(6,  5, 14),   look: new THREE.Vector3(2, 3, 0) },   // at the door
  { pos: new THREE.Vector3(2,  5, 10),   look: new THREE.Vector3(0, 3, -2) },  // crossing threshold
  { pos: new THREE.Vector3(-2, 5.5, 7),  look: new THREE.Vector3(-2, 3, -4) }, // interior wide over tables
  { pos: new THREE.Vector3(2,  4.5, 2),  look: new THREE.Vector3(-2, 3, -4) }, // counter approach
  { pos: new THREE.Vector3(-1, 4, 0),    look: new THREE.Vector3(0, 5, -7) },  // look at menu board
];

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

    const t = s.current;
    const seg = t * (path.length - 1);
    const i = Math.min(Math.floor(seg), path.length - 2);
    const k = seg - i;
    // smooth the segment blend
    const ease = k * k * (3 - 2 * k);

    tmpPos.copy(path[i].pos).lerp(path[i + 1].pos, ease);
    tmpLook.copy(path[i].look).lerp(path[i + 1].look, ease);

    camera.position.set(
      tmpPos.x + s.mouseX * 0.8,
      tmpPos.y - s.mouseY * 0.5,
      tmpPos.z
    );
    camera.lookAt(tmpLook);
  });

  return null;
}
