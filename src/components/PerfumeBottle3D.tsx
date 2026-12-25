import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

// Half-profile of the bottle (radius, height), revolved around the Y axis.
const OUTER: [number, number][] = [
  [0, 0],
  [0.85, 0],
  [0.98, 0.08],
  [1, 0.2],
  [1, 1.45],
  [0.82, 1.6],
  [0.42, 1.72],
  [0.36, 1.8],
  [0.36, 2.0],
  [0, 2.0],
]

// Liquid fill, slightly inside the glass, stopping below the shoulder.
const LIQUID: [number, number][] = [
  [0, 0.05],
  [0.8, 0.05],
  [0.9, 0.15],
  [0.9, 1.25],
  [0.6, 1.36],
  [0, 1.36],
]

function toVectors(points: [number, number][]) {
  return points.map(([x, y]) => new THREE.Vector2(x, y))
}

// Lights the glass with a studio-style room reflection, with no network fetch.
function StudioEnvironment() {
  const gl = useThree((s) => s.gl)
  const scene = useThree((s) => s.scene)
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl)
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = env
    return () => {
      scene.environment = null
      env.dispose()
      pmrem.dispose()
    }
  }, [gl, scene])
  return null
}

export function BottleScene() {
  const group = useRef<THREE.Group>(null!)
  const outer = useMemo(() => toVectors(OUTER), [])
  const liquid = useMemo(() => toVectors(LIQUID), [])

  useFrame((state, delta) => {
    group.current.rotation.y += delta * 0.35
    const targetX = state.pointer.y * 0.12
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetX, 0.05)
  })

  return (
    <>
      <StudioEnvironment />
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 4]} intensity={1.4} />
      <pointLight position={[-4, 2, -2]} color="#f3d9d0" intensity={20} />
      <group ref={group} position={[0, -1, 0]}>
        {/* Glass shell */}
        <mesh>
          <latheGeometry args={[outer, 96]} />
          <meshPhysicalMaterial
            color="#fff4f7"
            roughness={0.04}
            transmission={1}
            thickness={0.5}
            ior={1.45}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>
        {/* Perfume */}
        <mesh>
          <latheGeometry args={[liquid, 96]} />
          <meshPhysicalMaterial color="#8f3f62" roughness={0.2} metalness={0} />
        </mesh>
        {/* Gold cap */}
        <mesh position={[0, 2.25, 0]}>
          <cylinderGeometry args={[0.42, 0.42, 0.5, 48]} />
          <meshStandardMaterial color="#c9a46a" metalness={1} roughness={0.25} />
        </mesh>
      </group>
    </>
  )
}
