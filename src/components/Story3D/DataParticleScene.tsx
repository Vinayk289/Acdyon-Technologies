'use client'

import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { PerspectiveCamera, Stars, Sparkles, Float } from '@react-three/drei'
import * as THREE from 'three'

interface DataParticleSceneProps {
  progress: number // 0.0 to 1.0
}

function ParticleField({ progress }: { progress: number }) {
  const pointsRef = useRef<THREE.Points>(null)
  const coreRef = useRef<THREE.Group>(null)
  const networkRef = useRef<THREE.Group>(null)
  const dashboardRef = useRef<THREE.Group>(null)

  const count = 2500

  // Generate initial particle positions and target positions
  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)

    const colorChaos = new THREE.Color('#818cf8')
    const colorCyan = new THREE.Color('#06b6d4')
    const colorEmerald = new THREE.Color('#10b981')

    for (let i = 0; i < count; i++) {
      // Random chaos initial distribution
      const u = Math.random()
      const v = Math.random()
      const theta = u * 2.0 * Math.PI
      const phi = Math.acos(2.0 * v - 1.0)
      const r = Math.cbrt(Math.random()) * 6

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pos[i * 3 + 2] = r * Math.cos(phi)

      // Gradient color mapping
      const mixColor = Math.random() > 0.5 ? colorChaos : (Math.random() > 0.5 ? colorCyan : colorEmerald)
      col[i * 3] = mixColor.r
      col[i * 3 + 1] = mixColor.g
      col[i * 3 + 2] = mixColor.b
    }

    return { positions: pos, colors: col }
  }, [count])

  useFrame((state, delta) => {
    if (pointsRef.current) {
      // Rotate points slowly
      pointsRef.current.rotation.y += delta * 0.15
      pointsRef.current.rotation.x += delta * 0.05
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.8
      coreRef.current.rotation.z += delta * 0.4
    }

    if (networkRef.current) {
      networkRef.current.rotation.y -= delta * 0.3
    }

    if (dashboardRef.current) {
      dashboardRef.current.rotation.y += delta * 0.2
    }
  })

  // Stage index (0 to 5)
  const currentStage = Math.min(5, Math.floor(progress * 6))

  return (
    <group>
      {/* Dynamic 3D Particle Cloud */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          vertexColors
          transparent
          opacity={0.85}
          sizeAttenuation
        />
      </points>

      {/* AI INTELLIGENCE CORE (Active in Stage 3: AI Processing) */}
      <group ref={coreRef} position={[0, 0, 0]} scale={currentStage >= 2 ? 1 : 0.001}>
        <mesh>
          <icosahedronGeometry args={[1.6, 2]} />
          <meshStandardMaterial
            color="#6366F1"
            emissive="#4f46e5"
            emissiveIntensity={1.8}
            wireframe
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.9, 32, 32]} />
          <meshStandardMaterial
            color="#06B6D4"
            emissive="#0891b2"
            emissiveIntensity={2.2}
          />
        </mesh>
      </group>

      {/* NEURAL NETWORK CONNECTIONS (Active in Stage 4: Insights) */}
      <group ref={networkRef} scale={currentStage >= 3 ? 1 : 0.001}>
        {[-2, 0, 2].map((x, i) => (
          <mesh key={i} position={[x, Math.sin(i) * 1.5, 0]}>
            <octahedronGeometry args={[0.5]} />
            <meshStandardMaterial color="#22d3ee" emissive="#06b6d4" emissiveIntensity={1.5} />
          </mesh>
        ))}
      </group>

      {/* HOLOGRAPHIC DASHBOARD GRID (Active in Stage 5 & 6) */}
      <group ref={dashboardRef} position={[0, -0.2, 0]} scale={currentStage >= 4 ? 1 : 0.001}>
        <mesh rotation={[-Math.PI / 6, 0, 0]}>
          <planeGeometry args={[5, 3]} />
          <meshBasicMaterial color="#6366f1" wireframe transparent opacity={0.4} />
        </mesh>
        {/* Success Orbit Rings */}
        <mesh rotation={[Math.PI / 4, 0, 0]}>
          <torusGeometry args={[3.2, 0.04, 16, 64]} />
          <meshBasicMaterial color="#10b981" />
        </mesh>
      </group>
    </group>
  )
}

function CameraRig({ progress }: { progress: number }) {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null)

  useFrame(() => {
    if (!cameraRef.current) return
    // Camera orbits smoothly around the data sphere/core as scroll progresses
    const angle = progress * Math.PI * 2
    const targetX = Math.sin(angle) * 7.5
    const targetZ = Math.cos(angle) * 7.5
    const targetY = (progress - 0.5) * 3

    cameraRef.current.position.x = THREE.MathUtils.lerp(cameraRef.current.position.x, targetX, 0.08)
    cameraRef.current.position.y = THREE.MathUtils.lerp(cameraRef.current.position.y, targetY, 0.08)
    cameraRef.current.position.z = THREE.MathUtils.lerp(cameraRef.current.position.z, targetZ, 0.08)

    cameraRef.current.lookAt(0, 0, 0)
  })

  return <PerspectiveCamera ref={cameraRef} makeDefault position={[0, 0, 7.5]} fov={50} />
}

export default function DataParticleScene({ progress }: DataParticleSceneProps) {
  return (
    <div className="w-full h-full relative cursor-grab active:cursor-grabbing">
      <Canvas
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['#06070c']} />
        
        {/* Lighting */}
        <ambientLight intensity={0.7} />
        <directionalLight position={[10, 10, 5]} intensity={1.8} color="#818cf8" />
        <directionalLight position={[-10, -10, -5]} intensity={1.0} color="#06b6d4" />
        <pointLight position={[0, 0, 0]} intensity={3} color="#6366f1" />

        {/* Ambient Stars & Sparkles */}
        <Stars radius={60} depth={50} count={3500} factor={4} saturation={0.5} fade speed={1.5} />
        <Sparkles count={200} scale={20} size={2.5} speed={0.5} color="#67e8f9" />

        {/* Scroll Camera */}
        <CameraRig progress={progress} />

        {/* Particle Story Engine */}
        <ParticleField progress={progress} />
      </Canvas>
    </div>
  )
}
