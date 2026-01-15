"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

import * as THREE from 'three'
import { useRef, useState, useMemo, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Text, TrackballControls } from '@react-three/drei'

// Skill list
const SKILLS = [
    "Python", "LLMs", "RAG", "LangChain",
    "DeepSeek", "FAISS", "React", "Node.js",
    "MongoDB", "TensorFlow", "SQL", "Git",
    "Next.js", "Docker", "AWS", "PyTorch"
];

function Word({ children, ...props }: any) {
    const color = new THREE.Color()
    const fontProps = { fontSize: 2.5, letterSpacing: -0.05, lineHeight: 1, 'material-toneMapped': false }
    const ref = useRef<any>(null!)
    const [hovered, setHovered] = useState(false)
    const over = (e: any) => (e.stopPropagation(), setHovered(true))
    const out = () => setHovered(false)
    // Change the mouse cursor on hover
    useEffect(() => {
        if (hovered) document.body.style.cursor = 'pointer'
        return () => { document.body.style.cursor = 'auto' }
    }, [hovered])
    // Tie component to the render-loop
    useFrame(({ camera }) => {
        // Make text face the camera
        if (ref.current) {
            ref.current.quaternion.copy(camera.quaternion)
            // Animate color
            ref.current.material.color.lerp(color.set(hovered ? '#00f3ff' : 'white'), 0.1)
        }
    })
    return <Text ref={ref} onPointerOver={over} onPointerOut={out} onClick={() => console.log('clicked')} {...props} {...fontProps}>{children}</Text>
}

function Cloud({ count = 4, radius = 20 }) {
    // Create a cloud of words
    const words = useMemo(() => {
        const temp = []
        const spherical = new THREE.Spherical()
        const phiSpan = Math.PI / (count + 1)
        const thetaSpan = (Math.PI * 2) / count
        for (let i = 1; i < count + 1; i++)
            for (let j = 0; j < count; j++) temp.push([new THREE.Vector3().setFromSpherical(spherical.set(radius, phiSpan * i, thetaSpan * j)), SKILLS[(i * count + j) % SKILLS.length]])
        return temp
    }, [count, radius])
    return words.map(([pos, word], index) => <Word key={index} position={pos}>{word}</Word>)
}

export default function SkillSphere() {
    return (
        <div className="h-[600px] w-full cursor-grab active:cursor-grabbing">
            <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 35], fov: 90 }}>
                <fog attach="fog" args={['#000', 0, 80]} />
                <Cloud count={4} radius={20} />
                <TrackballControls noZoom rotateSpeed={2} />
            </Canvas>
        </div>
    )
}
