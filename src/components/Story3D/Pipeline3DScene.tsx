'use client'

import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { PerspectiveCamera, Stars, Sparkles } from '@react-three/drei'
import { StageNodes } from './StageNodes'
import * as THREE from 'three'

interface Pipeline3DSceneProps {
  progress: number // 0.0 to 1.0
}

function CameraRig({ progress }: { progress: number }) {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null)

  useFrame(() => {
    if (!cameraRef.current) return
    // Camera travels smoothly along the pipeline X axis from -8 to +8
    const targetX = -8 + progress * 16
    const targetY = Math.sin(progress * Math.PI * 2) * 0.4
    const targetZ = 6.5 - Math.sin(progress * Math.PI) * 1.5

    cameraRef.current.position.x = THREE.MathUtils.lerp(cameraRef.current.position.x, targetX, 0.08)
    cameraRef.current.position.y = THREE.MathUtils.lerp(cameraRef.current.position.y, targetY, 0.08)
    cameraRef.current.position.z = THREE.MathUtils.lerp(cameraRef.current.position.z, targetZ, 0.08)

    // Look slightly ahead of current position
    cameraRef.current.lookAt(targetX + 0.2, 0, 0)
  })

  return <PerspectiveCamera ref={cameraRef} makeDefault position={[-8, 0, 6.5]} fov={50} />
}

export default function Pipeline3DScene({ progress }: Pipeline3DSceneProps) {
  return (
    <div className="w-full h-full relative cursor-grab active:cursor-grabbing">
      <Canvas
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['#07080d']} />
        
        {/* Lights */}
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#818cf8" />
        <directionalLight position={[-10, -10, -5]} intensity={0.8} color="#06b6d4" />
        <pointLight position={[0, 0, 2]} intensity={2} color="#6366f1" />

        {/* Dynamic Starfield & Particle Dust */}
        <Stars radius={50} depth={50} count={3000} factor={4} saturation={0.5} fade speed={1.5} />
        <Sparkles count={150} scale={20} size={2.5} speed={0.4} color="#67e8f9" />

        {/* Scroll Linked Camera */}
        <CameraRig progress={progress} />

        {/* 6 Stage Nodes */}
        <StageNodes progress={progress} />
      </Canvas>
    </div>
  )
}
