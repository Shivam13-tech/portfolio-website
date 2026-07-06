import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { gsap, ScrollTrigger } from '../lib/gsap.js'

function ParticleField({ count = 900, scrollState }) {
  const pointsRef = useRef()

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 26
      arr[i * 3 + 1] = (Math.random() - 0.5) * 40
      arr[i * 3 + 2] = (Math.random() - 0.5) * 16 - 4
    }
    return arr
  }, [count])

  useFrame((state, delta) => {
    if (!pointsRef.current) return
    const velocityBoost = Math.min(Math.abs(scrollState.current.velocity) * 0.00025, 0.6)
    pointsRef.current.rotation.y += delta * (0.02 + velocityBoost)
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.08
    pointsRef.current.position.y = scrollState.current.progress * 6
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.028} color="#4FC1CE" transparent opacity={0.4} sizeAttenuation />
    </points>
  )
}

// Signature 3D element: a wireframe "compile graph" that drifts through
// the page as the user scrolls, rotates on its own, and leans toward
// the cursor — like a data structure resolving itself in real time.
function CompileGraph({ scrollState, mouseTarget }) {
  const groupRef = useRef()
  const innerRef = useRef()
  const outerRef = useRef()

  useFrame((state, delta) => {
    if (!groupRef.current || !innerRef.current || !outerRef.current) return
    const progress = scrollState.current.progress

    // Fade hard after the hero (first ~22% of scroll), then fade back in
    // faintly around the projects section for continuity.
    const heroFade = 1 - THREE.MathUtils.smoothstep(progress, 0.05, 0.24)
    const midGhost = THREE.MathUtils.smoothstep(progress, 0.45, 0.55) * (1 - THREE.MathUtils.smoothstep(progress, 0.68, 0.78))
    const opacity = Math.max(heroFade * 0.55, midGhost * 0.16)

    innerRef.current.material.opacity = THREE.MathUtils.lerp(innerRef.current.material.opacity, opacity, 0.08)
    outerRef.current.material.opacity = THREE.MathUtils.lerp(outerRef.current.material.opacity, opacity * 0.4, 0.08)

    innerRef.current.rotation.y += delta * 0.22
    innerRef.current.rotation.x += delta * 0.08
    outerRef.current.rotation.y -= delta * 0.1

    groupRef.current.position.y = -progress * 14
    groupRef.current.position.z = -2 - progress * 6
    groupRef.current.rotation.z = progress * Math.PI * 0.6

    const targetRotY = mouseTarget.current.x * 0.4
    const targetRotX = mouseTarget.current.y * 0.25
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.05)
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.05)
  })

  return (
    <group ref={groupRef} position={[0, 0, -2]}>
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[2.4, 1]} />
        <meshBasicMaterial color="#F5A623" wireframe transparent opacity={0} />
      </mesh>
      <mesh ref={outerRef} rotation={[0.4, 0.2, 0]}>
        <icosahedronGeometry args={[3.2, 0]} />
        <meshBasicMaterial color="#4FC1CE" wireframe transparent opacity={0} />
      </mesh>
    </group>
  )
}

function CameraRig({ scrollState }) {
  useFrame(({ camera }) => {
    const p = scrollState.current.progress
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 7 - p * 1.5, 0.05)
    camera.lookAt(0, -p * 8, 0)
  })
  return null
}

export default function Scene() {
  const scrollState = useRef({ progress: 0, velocity: 0 })
  const mouseTarget = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.4,
      onUpdate: (self) => {
        scrollState.current.progress = self.progress
        scrollState.current.velocity = self.getVelocity()
      },
    })

    const xTo = gsap.quickTo(mouseTarget.current, 'x', { duration: 0.7, ease: 'power3' })
    const yTo = gsap.quickTo(mouseTarget.current, 'y', { duration: 0.7, ease: 'power3' })
    const onMouseMove = (e) => {
      xTo((e.clientX / window.innerWidth) * 2 - 1)
      yTo(-(e.clientY / window.innerHeight) * 2 + 1)
    }
    window.addEventListener('mousemove', onMouseMove, { passive: true })

    return () => {
      trigger.kill()
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 7], fov: 50 }}
      gl={{ antialias: true, alpha: true }}
      className="!fixed !inset-0"
    >
      <ParticleField scrollState={scrollState} />
      <CompileGraph scrollState={scrollState} mouseTarget={mouseTarget} />
      <CameraRig scrollState={scrollState} />
    </Canvas>
  )
}
