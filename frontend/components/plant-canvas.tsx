"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

function PlantShape() {
  return (
    <group>
      <mesh position={[0, -0.4, 0]}>
        <cylinderGeometry args={[0.06, 0.08, 1.3, 16]} />
        <meshStandardMaterial color="#4f7f37" />
      </mesh>
      <mesh position={[-0.35, 0.1, 0.1]} rotation={[0.3, 0, 0.8]}>
        <sphereGeometry args={[0.22, 24, 24]} />
        <meshStandardMaterial color="#82bb5d" />
      </mesh>
      <mesh position={[0.32, 0.22, -0.1]} rotation={[-0.4, 0, -0.7]}>
        <sphereGeometry args={[0.2, 24, 24]} />
        <meshStandardMaterial color="#92c96b" />
      </mesh>
      <mesh position={[0, 0.7, 0]}>
        <sphereGeometry args={[0.12, 24, 24]} />
        <meshStandardMaterial color="#d8c878" />
      </mesh>
    </group>
  );
}

export function PlantCanvas() {
  return (
    <div className="h-[420px] overflow-hidden rounded-[2rem] bg-gradient-to-b from-forest-100 to-[#e8d7ad]">
      <Canvas camera={{ position: [0, 0.5, 3.3], fov: 45 }}>
        <ambientLight intensity={1.2} />
        <directionalLight position={[3, 4, 5]} intensity={2} />
        <PlantShape />
        <OrbitControls enablePan={false} minDistance={2.5} maxDistance={4.5} />
      </Canvas>
    </div>
  );
}
