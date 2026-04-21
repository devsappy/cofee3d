import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import * as THREE from 'three';
import Shop from './Shop.jsx';
import CameraRig from './CameraRig.jsx';
import Street from './Street.jsx';
import Neighborhood from './Neighborhood.jsx';
import StreetFurniture from './StreetFurniture.jsx';
import People from './People.jsx';
import { C } from './palette.js';

export default function Scene() {
  return (
    <Canvas
      id="scene"
      shadows
      dpr={[1, 2]}
      camera={{ fov: 42, position: [14, 10, 16], near: 0.1, far: 400 }}
      onCreated={({ gl, scene }) => {
        gl.setClearColor(C.cream, 1);
        scene.fog = new THREE.Fog(C.cream, 60, 140);
      }}
      style={{ position: 'fixed', inset: 0, zIndex: 0, width: '100vw', height: '100vh' }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.55} />
        <directionalLight
          position={[18, 28, 18]}
          intensity={1.05}
          color="#fff1d9"
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-near={0.5}
          shadow-camera-far={120}
          shadow-camera-left={-40}
          shadow-camera-right={40}
          shadow-camera-top={40}
          shadow-camera-bottom={-20}
        />
        <directionalLight position={[-18, 10, -10]} intensity={0.35} color="#c9b48a" />
        <directionalLight position={[0, 6, 20]} intensity={0.18} color="#d9c8a0" />

        <Neighborhood />
        <Street />
        <StreetFurniture />
        <Shop />
        <People />

        <CameraRig />
      </Suspense>
    </Canvas>
  );
}
