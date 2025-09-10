import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text, OrbitControls } from "@react-three/drei";

        function SphereWithText() {
        const meshRef = useRef();

        // Rotate continuously
        useFrame(() => {
            meshRef.current.rotation.y += 0.01; // rotate around Y-axis
            meshRef.current.rotation.x += 0.005; // slight X-axis rotation
        });

            return (
                <group ref={meshRef}>
                {/* Sphere */}
                <mesh>
                    <sphereGeometry args={[1.2, 64, 64]} />
                    <meshStandardMaterial color="#4F46E5" roughness={0.5} metalness={0.7} />
                </mesh>

                {/* Text on top of sphere */}
                <Text position={[0, 0, 1.21]} fontSize={0.8} color="white" anchorX="center" anchorY="middle">
                    DP
                </Text>
                            </group>
            );
            }

        export default function RotatingSphere() {
        return (
            <div className="w-full h-[400px]">
            <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[5, 5, 5]} intensity={1} />
                <SphereWithText />
                <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
            </Canvas>
            </div>
        );
        }
