"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Sphere, Line } from "@react-three/drei";

export default function NeuralNet() {
    const groupRef = useRef<THREE.Group>(null);

    // Generate random points
    const count = 40;
    const radius = 6;

    const points = useMemo(() => {
        return new Array(count).fill(0).map(() => {
            return new THREE.Vector3(
                (Math.random() - 0.5) * radius * 2,
                (Math.random() - 0.5) * radius * 2,
                (Math.random() - 0.5) * radius * 2
            );
        });
    }, []);

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
            groupRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.1;
        }
    });

    return (
        <group ref={groupRef}>
            {points.map((point, i) => (
                <Sphere
                    key={i}
                    position={point}
                    args={[0.08, 16, 16]}
                >
                    <meshStandardMaterial color="#00f3ff" emissive="#00f3ff" emissiveIntensity={1} toneMapped={false} />
                </Sphere>
            ))}

            {/* Connections */}
            {points.map((point, i) => {
                // Connect to next neighbor
                const nextPoint = points[(i + 1) % count];
                return (
                    <Line key={`line1-${i}`} points={[point, nextPoint]} color="#bc13fe" opacity={0.2} transparent lineWidth={1} />
                );
            })}
            {points.map((point, i) => {
                // Connect to 2nd neighbor for complexity
                const nextPoint = points[(i + 3) % count];
                return (
                    <Line key={`line2-${i}`} points={[point, nextPoint]} color="#3b82f6" opacity={0.1} transparent lineWidth={1} />
                );
            })}
        </group>
    );
}
