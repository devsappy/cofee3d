import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import * as THREE from 'three';
import Shop from './Shop.jsx';
import CameraRig from './CameraRig.jsx';
import Street from './Street.jsx';
import Neighborhood from './Neighborhood.jsx';
import StreetFurniture from './StreetFurniture.jsx';
import People from './People.jsx';
import MenuBillboard from './MenuBillboard.jsx';
import { C } from './palette.js';

export default function Scene() {
  return (
    <Canvas
      id="scene"
      shadows
      dpr={[1, 2]}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      camera={{ fov: 42, position: [14, 10, 16], near: 0.1, far: 400 }}
      onCreated={({ gl, scene }) => {
        gl.setClearColor(C.cream, 1);
        gl.toneMapping = THREE.NoToneMapping;
        scene.fog = new THREE.Fog(C.cream, 55, 140);
      }}
      style={{ position: 'fixed', inset: 0, zIndex: 0, width: '100vw', height: '100vh' }}
    >
      <Suspense fallback={null}>
        {/* hemisphere = sky/ground balance, gives objects natural top-lit feel */}
        <hemisphereLight color="#fff4dc" groundColor="#6b5a44" intensity={0.42} />

        {/* fill ambient so shadows don't crush */}
        <ambientLight intensity={0.35} color="#fff1d9" />

        {/* key sun — warm, casts shadows */}
        <directionalLight
          position={[22, 32, 20]}
          intensity={1.15}
          color="#fff0d0"
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-bias={-0.0008}
          shadow-normalBias={0.04}
          shadow-camera-near={0.5}
          shadow-camera-far={140}
          shadow-camera-left={-46}
          shadow-camera-right={46}
          shadow-camera-top={46}
          shadow-camera-bottom={-22}
        />

        {/* soft back-fill to shape faces on the far sides */}
        <directionalLight position={[-20, 12, -12]} intensity={0.28} color="#b89d76" />

        {/* front fill so the storefront reads with detail when camera is close */}
        <directionalLight position={[0, 8, 24]} intensity={0.22} color="#d9c8a0" />

        {/* rim from behind the scene for silhouette separation */}
        <directionalLight position={[0, 14, -30]} intensity={0.35} color="#f0c990" />

        <Neighborhood />
        <Street />
        <StreetFurniture />
        <Shop />
        <People />
        <MenuBillboard />

        <CameraRig />
      </Suspense>
    </Canvas>
  );
}