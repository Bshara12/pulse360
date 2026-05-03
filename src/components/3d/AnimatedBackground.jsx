import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {  OrbitControls } from '@react-three/drei';

/**
 * RotatingSphere — primary 3D mesh that rotates on Y axis each frame.
 */
const RotatingSphere = () => {
  const ref = useRef();

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.25;
      ref.current.rotation.x += delta * 0.08;
    }
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[1, 64, 64]} />
      <meshPhongMaterial
        color="#0B1C3D"
        emissive="#00F5D4"
        emissiveIntensity={0.15}
        wireframe={false}
      />
    </mesh>
  );
};

/**
 * RotatingIcosahedron — secondary wireframe shape for depth.
 */
const RotatingIcosahedron = () => {
  const ref = useRef();

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta * 0.3;
      ref.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <mesh ref={ref} position={[1.5, 1, -1]}>
      <icosahedronGeometry args={[0.5, 4]} />
      <meshPhongMaterial
        color="#00F5D4"
        emissive="#00F5D4"
        emissiveIntensity={0.3}
        wireframe
        transparent
        opacity={0.4}
      />
    </mesh>
  );
};

/**
 * AnimatedBackground
 * Full-bleed Three.js canvas used as a hero section backdrop.
 * Uses useFrame hooks instead of framer-motion to avoid bridge overhead.
 */
const AnimatedBackground = () => (
  <Canvas
    camera={{ position: [0, 0, 3], fov: 45 }}
    dpr={1.5}
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
  >
    <ambientLight intensity={0.6} />
    <pointLight position={[10, 10, 10]} intensity={1.5} />
    <pointLight position={[-10, -10, 10]} intensity={0.8} color="#00F5D4" />

    <RotatingSphere />
    <RotatingIcosahedron />

    <OrbitControls
      enableZoom={false}
      enablePan={false}
      autoRotate
      autoRotateSpeed={0.5}
    />
  </Canvas>
);

export default AnimatedBackground;