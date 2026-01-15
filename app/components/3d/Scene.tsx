"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense } from "react";
import NeuralNet from "./NeuralNet";
import { Environment, Stars } from "@react-three/drei";
import * as THREE from "three";

function Rig() {
    useFrame((state) => {
        // Smooth mouse camera movement
        state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, state.pointer.x * 0.5, 0.05);
        state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, state.pointer.y * 0.5, 0.05);
        state.camera.lookAt(0, 0, 0);
    });
    return null;
}

export default function Scene() {
    return (
        <div className="absolute inset-0 z-0">
            <Canvas
                camera={{ position: [0, 0, 10], fov: 45 }}
                gl={{ antialias: true, alpha: true }}
                dpr={[1, 2]}
            >
                <Suspense fallback={null}>
                    <color attach="background" args={['#050505']} />
                    <Environment preset="city" />
                    <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                    <NeuralNet />
                    <Rig />
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} intensity={1} color="#00f3ff" />
                    <pointLight position={[-10, -10, -10]} intensity={1} color="#bc13fe" />
                </Suspense>
            </Canvas>
        </div>
    );
}
