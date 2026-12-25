import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

/* Liquid wordmark: port of the rocaille-shader "liquid-logo" mode
   (MIT, tdimino/claude-code-minoan). A pointer-driven radial warp and a
   chromatic split bend the logo around the cursor; an idle Lissajous keeps it
   breathing when the pointer is still. The logo is drawn into a canvas texture,
   so it needs no image asset. */

const BRAND = 'Alliance'
const SUB = 'parfumerie'
const FONT = '"Cormorant Garamond", Georgia, serif'

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`

const fragmentShader = `
  uniform sampler2D uLogo;
  uniform vec2  uResolution;
  uniform vec2  uLogoSize;
  uniform vec2  uMouse;
  uniform float uTime;
  uniform float uTimeSinceInteract;
  uniform float uDistortion;
  uniform float uRadius;
  uniform float uDecay;
  uniform float uChroma;
  uniform float uIdleAmp;
  uniform float uIdleSpeed;
  varying vec2 vUv;

  void main() {
    float asp = uResolution.x / max(uResolution.y, 1.0);
    float logoAsp = uLogoSize.x / max(uLogoSize.y, 1.0);
    // Contain the logo in the canvas, keeping its aspect ratio.
    vec2 scale = (logoAsp > asp) ? vec2(1.0, asp / logoAsp) : vec2(logoAsp / asp, 1.0);
    vec2 centered = (vUv - 0.5) / scale + 0.5;

    // Aspect-corrected displacement from cursor to pixel.
    vec2 d = vec2((vUv.x - uMouse.x) * asp, vUv.y - uMouse.y);
    float r2 = dot(d, d);
    float w = exp(-r2 / (uRadius * uRadius)) * exp(-uTimeSinceInteract * uDecay);

    // Idle breathing, independent of the cursor.
    vec2 iv = centered;
    iv += sin(iv.yx * 3.0 + uTime * uIdleSpeed) * uIdleAmp;
    iv += sin(iv.yx * 1.7 - uTime * uIdleSpeed * 0.8) * uIdleAmp * 0.6;
    vec2 idle = iv - centered;

    // Pull the sample toward the cursor: the logo bulges outward.
    vec2 pullUv = vec2(d.x / asp, d.y) * (uDistortion * w);
    vec2 sampleUv = centered - pullUv + idle;

    // Chromatic split along the cursor-to-pixel direction.
    vec2 chromaDir = (r2 > 1e-6) ? normalize(d) : vec2(0.0);
    vec2 chromaOff = vec2(chromaDir.x / asp, chromaDir.y) * (uChroma * w);
    vec2 uvR = sampleUv - chromaOff;
    vec2 uvB = sampleUv + chromaOff;

    // Per-channel bounds, so clamped edges do not leave a coloured fringe.
    float insideR = step(0.0, uvR.x) * step(uvR.x, 1.0) * step(0.0, uvR.y) * step(uvR.y, 1.0);
    float insideG = step(0.0, sampleUv.x) * step(sampleUv.x, 1.0) * step(0.0, sampleUv.y) * step(sampleUv.y, 1.0);
    float insideB = step(0.0, uvB.x) * step(uvB.x, 1.0) * step(0.0, uvB.y) * step(uvB.y, 1.0);

    float r = texture2D(uLogo, uvR).r * insideR;
    vec4 g = texture2D(uLogo, sampleUv);
    float b = texture2D(uLogo, uvB).b * insideB;
    gl_FragColor = vec4(r, g.g * insideG, b, g.a * insideG);
  }
`

type PointerState = { x: number; y: number; last: number }

async function drawLogo(): Promise<HTMLCanvasElement> {
  await document.fonts.load(`500 230px ${FONT}`)
  await document.fonts.load(`italic 400 96px ${FONT}`)
  const measure = document.createElement('canvas').getContext('2d')!
  measure.font = `500 230px ${FONT}`
  const width = Math.ceil(measure.measureText(BRAND).width) + 40
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = 520
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#2a1e24'
  ctx.font = `500 230px ${FONT}`
  ctx.fillText(BRAND, 20, 320)
  ctx.font = `italic 400 96px ${FONT}`
  ctx.fillText(SUB, 30, 450)
  return canvas
}

function usePrefersReducedMotion() {
  const [reduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  return reduced
}

function LogoMesh({ pointer, reduced }: { pointer: RefObject<PointerState>; reduced: boolean }) {
  const material = useRef<THREE.ShaderMaterial>(null!)
  const gl = useThree((s) => s.gl)

  const uniforms = useMemo(
    () => ({
      uLogo: { value: new THREE.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1) as THREE.Texture },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uLogoSize: { value: new THREE.Vector2(1000, 520) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uTime: { value: 0 },
      uTimeSinceInteract: { value: 0 },
      // Values from liquid-logo.md; halved under prefers-reduced-motion.
      uDistortion: { value: reduced ? 0.2 : 0.4 },
      uRadius: { value: 0.25 },
      uDecay: { value: 3.0 },
      uChroma: { value: 0.015 },
      uIdleAmp: { value: reduced ? 0.003 : 0.012 },
      uIdleSpeed: { value: 0.6 },
    }),
    [reduced],
  )

  // Draw the logo once the brand font is ready, then hand it to the shader.
  useEffect(() => {
    let cancelled = false
    let texture: THREE.CanvasTexture | null = null
    drawLogo().then((canvas) => {
      if (cancelled) return
      texture = new THREE.CanvasTexture(canvas)
      texture.colorSpace = THREE.SRGBColorSpace
      // Write through the material: R3F owns its uniforms object.
      const u = material.current.uniforms
      u.uLogo.value.dispose()
      u.uLogo.value = texture
      u.uLogoSize.value.set(canvas.width, canvas.height)
    })
    return () => {
      cancelled = true
      texture?.dispose()
    }
  }, [])

  useFrame((state) => {
    const u = material.current.uniforms
    const p = pointer.current
    const since = (performance.now() - p.last) / 1000
    const t = state.clock.elapsedTime
    u.uTime.value = t
    u.uTimeSinceInteract.value = since
    u.uResolution.value.set(gl.domElement.width, gl.domElement.height)
    if (since > 0.5) {
      // No recent pointer: drive the warp from a slow Lissajous path.
      u.uMouse.value.set(0.5 + 0.22 * Math.cos(t * 1.3), 0.5 + 0.22 * Math.sin(t * 1.7))
    } else {
      u.uMouse.value.set(p.x, p.y)
    }
  })

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
      />
    </mesh>
  )
}

export function LiquidLogo() {
  const reduced = usePrefersReducedMotion()
  const pointer = useRef<PointerState>({ x: 0.5, y: 0.5, last: -1e9 })

  return (
    <div
      role="img"
      aria-label="Alliance parfumerie"
      className="relative aspect-[2/1] w-full max-w-xl"
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect()
        pointer.current = {
          x: (event.clientX - rect.left) / rect.width,
          y: 1 - (event.clientY - rect.top) / rect.height,
          last: performance.now(),
        }
      }}
      onPointerLeave={() => {
        // Start the release decay, as the reference runtime does.
        pointer.current.last = performance.now()
      }}
    >
      <Canvas dpr={[1, 2]} gl={{ alpha: true, antialias: true, premultipliedAlpha: false }} aria-hidden="true">
        <LogoMesh pointer={pointer} reduced={reduced} />
      </Canvas>
    </div>
  )
}
