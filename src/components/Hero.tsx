import { Canvas } from '@react-three/fiber'
import { ShaderGradient, ShaderGradientCanvas } from '@shadergradient/react'
import { BottleScene } from './PerfumeBottle3D'
import { LiquidLogo } from './LiquidLogo'

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-dvh items-center overflow-hidden pt-28 pb-16">
      <div className="absolute inset-0 -z-10">
        <ShaderGradientCanvas style={{ position: 'absolute', inset: 0 }} pointerEvents="none" fov={45} pixelDensity={1}>
          <ShaderGradient
            control="props"
            type="waterPlane"
            animate="on"
            uSpeed={0.25}
            uStrength={1.2}
            uDensity={1.1}
            uFrequency={5.5}
            uAmplitude={1.2}
            color1="#f6e6cf"
            color2="#e3b08a"
            color3="#7fa3b8"
            grain="off"
            lightType="3d"
            brightness={1.1}
            cAzimuthAngle={180}
            cPolarAngle={80}
            cDistance={5}
            cameraZoom={1}
            positionY={-0.6}
            rotationX={-40}
            rotationZ={-10}
            reflection={0.1}
          />
        </ShaderGradientCanvas>
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-6 md:grid-cols-2">
        <div>
          <h1 className="sr-only">Alliance parfumerie</h1>
          <p className="text-base font-medium text-ink">Parfumerie & cosmétiques</p>
          <div className="mt-6">
            <LiquidLogo />
          </div>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-ink">
            Des parfums d'auteur inspirés de la Tunisie, des soins à l'huile d'olive et du maquillage pensé pour durer.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#collection"
              className="rounded-full bg-plum px-7 py-3.5 text-sm font-medium text-on-tint transition-transform duration-150 ease-out active:scale-[0.97]"
            >
              Découvrir la collection
            </a>
            <a
              href="#histoire"
              data-refract
              className="glass glass-text rounded-full px-7 py-3.5 text-sm font-medium text-ink transition-transform duration-150 ease-out active:scale-[0.97]"
            >
              Notre maison
            </a>
          </div>
        </div>

        <div className="relative h-[460px] md:h-[600px]" aria-label="Flacon de parfum en 3D">
          <Canvas camera={{ position: [0, 0.6, 7], fov: 32 }} dpr={[1, 2]} gl={{ alpha: true, antialias: true }}>
            <BottleScene />
          </Canvas>
        </div>
      </div>
    </section>
  )
}
