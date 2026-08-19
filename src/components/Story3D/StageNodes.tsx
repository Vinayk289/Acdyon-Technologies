'use client'

import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, MeshWobbleMaterial, Text, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

interface StageNodesProps {
  progress: number // 0.0 to 1.0
}

export function StageNodes({ progress }: StageNodesProps) {
  const githubRef = useRef<THREE.Group>(null)
  const webhookRef = useRef<THREE.Group>(null)
  const buildRef = useRef<THREE.Group>(null)
  const dockerRef = useRef<THREE.Group>(null)
  const cloudRef = useRef<THREE.Group>(null)
  const liveRef = useRef<THREE.Group>(null)
  const pulseParticleRef = useRef<THREE.Mesh>(null)

  // Determine active stage index (0 to 5)
  const currentStage = Math.min(5, Math.floor(progress * 6))

  useFrame((state, delta) => {
    // Constant slow rotation for ambient life
    if (githubRef.current) githubRef.current.rotation.y += delta * 0.4
    if (webhookRef.current) webhookRef.current.rotation.z += delta * 0.6
    if (buildRef.current) buildRef.current.rotation.x += delta * 0.3
    if (dockerRef.current) {
      dockerRef.current.rotation.y += delta * 0.5
      dockerRef.current.rotation.x += delta * 0.2
    }
    if (cloudRef.current) cloudRef.current.rotation.y -= delta * 0.3
    if (liveRef.current) liveRef.current.rotation.y += delta * 0.8

    // Animate energy pulse traveling down pipeline
    if (pulseParticleRef.current) {
      const pulseX = -10 + progress * 20
      pulseParticleRef.current.position.x = pulseX
    }
  })

  return (
    <group>
      {/* Dynamic Connecting Laser Energy Pipeline Bar */}
      <mesh position={[0, 0, -0.5]}>
        <cylinderGeometry args={[0.08, 0.08, 24, 16]} />
        <meshStandardMaterial
          color={progress > 0.1 ? '#06b6d4' : '#374151'}
          emissive={progress > 0.1 ? '#06b6d4' : '#111827'}
          emissiveIntensity={1.5}
          wireframe
        />
      </mesh>

      {/* Traveling Energy Pulse Node */}
      <mesh ref={pulseParticleRef} position={[-10, 0, 0]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshBasicMaterial color="#22d3ee" />
      </mesh>

      {/* STAGE 1: GITHUB REPOSITORY NODE */}
      <group ref={githubRef} position={[-8, 0, 0]}>
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.8}>
          <mesh>
            <boxGeometry args={[1.8, 1.8, 1.8]} />
            <meshStandardMaterial
              color="#2EA043"
              emissive="#1e7e34"
              emissiveIntensity={currentStage === 0 ? 1.2 : 0.3}
              roughness={0.2}
              metalness={0.8}
            />
          </mesh>
          {/* Glowing Git Branch Ring */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.4, 0.06, 16, 32]} />
            <meshBasicMaterial color="#34d399" />
          </mesh>
        </Float>
      </group>

      {/* STAGE 2: WEBHOOK PULSE TRIGGER */}
      <group ref={webhookRef} position={[-4.8, 0, 0]}>
        <Float speed={3} rotationIntensity={0.8} floatIntensity={1}>
          <mesh>
            <torusGeometry args={[1.3, 0.12, 16, 32]} />
            <meshStandardMaterial
              color="#06B6D4"
              emissive="#0891b2"
              emissiveIntensity={currentStage === 1 ? 1.8 : 0.4}
              wireframe={currentStage !== 1}
            />
          </mesh>
          <mesh>
            <octahedronGeometry args={[0.7]} />
            <meshStandardMaterial color="#67e8f9" emissive="#06b6d4" emissiveIntensity={1} />
          </mesh>
        </Float>
      </group>

      {/* STAGE 3: AUTOMATED BUILD MATRIX */}
      <group ref={buildRef} position={[-1.6, 0, 0]}>
        <Float speed={2.5} rotationIntensity={0.6} floatIntensity={0.6}>
          <group>
            {[-0.6, 0, 0.6].map((offset, i) => (
              <mesh key={i} position={[offset, offset, offset]}>
                <boxGeometry args={[0.5, 1.2, 0.5]} />
                <meshStandardMaterial
                  color="#6366F1"
                  emissive="#4338ca"
                  emissiveIntensity={currentStage === 2 ? 1.5 : 0.3}
                />
              </mesh>
            ))}
          </group>
        </Float>
      </group>

      {/* STAGE 4: 3D DOCKER CONTAINER ASSEMBLY */}
      <group ref={dockerRef} position={[1.6, 0, 0]}>
        <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
          <RoundedBox args={[1.8, 1.8, 1.8]} radius={0.15} smoothness={4}>
            <meshStandardMaterial
              color="#2496ED"
              emissive="#1d4ed8"
              emissiveIntensity={currentStage === 3 ? 1.6 : 0.3}
              roughness={0.1}
              metalness={0.9}
            />
          </RoundedBox>
          {/* Wireframe Container Overlay */}
          <mesh scale={1.1}>
            <boxGeometry args={[1.8, 1.8, 1.8]} />
            <meshBasicMaterial color="#60a5fa" wireframe />
          </mesh>
        </Float>
      </group>

      {/* STAGE 5: CLOUD INFRASTRUCTURE NODES */}
      <group ref={cloudRef} position={[4.8, 0, 0]}>
        <Float speed={1.8} rotationIntensity={0.5} floatIntensity={0.7}>
          <mesh>
            <icosahedronGeometry args={[1.3, 1]} />
            <meshStandardMaterial
              color="#A855F7"
              emissive="#7e22ce"
              emissiveIntensity={currentStage === 4 ? 1.6 : 0.3}
              wireframe
            />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <sphereGeometry args={[0.7, 16, 16]} />
            <meshStandardMaterial color="#c084fc" emissive="#9333ea" emissiveIntensity={1} />
          </mesh>
        </Float>
      </group>

      {/* STAGE 6: LIVE APPLICATION PRODUCTION ORB */}
      <group ref={liveRef} position={[8, 0, 0]}>
        <Float speed={3} rotationIntensity={1} floatIntensity={1.2}>
          <mesh>
            <sphereGeometry args={[1.2, 32, 32]} />
            <meshStandardMaterial
              color="#10B981"
              emissive="#059669"
              emissiveIntensity={currentStage === 5 ? 2.0 : 0.5}
              roughness={0.1}
            />
          </mesh>
          {/* Success Orbit Rings */}
          <mesh rotation={[Math.PI / 3, 0, 0]}>
            <torusGeometry args={[1.8, 0.04, 16, 64]} />
            <meshBasicMaterial color="#34d399" />
          </mesh>
          <mesh rotation={[-Math.PI / 3, 0, 0]}>
            <torusGeometry args={[2.1, 0.04, 16, 64]} />
            <meshBasicMaterial color="#6ee7b7" />
          </mesh>
        </Float>
      </group>
    </group>
  )
}
