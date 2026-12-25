import { useId } from 'react'

type Props = { text: string }

/* Liquid wordmark: an animated SVG turbulence drives a displacement map on
   the text, so the letters ripple like liquid. Pure CSS/SVG, no WebGL cost. */
export function LiquidLogo({ text }: Props) {
  const filterId = `liquid-${useId().replace(/:/g, '')}`
  return (
    <div className="inline-block">
      <svg className="absolute h-0 w-0" aria-hidden="true" focusable="false">
        <filter id={filterId} x="-20%" y="-30%" width="140%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="0.006 0.02" numOctaves="2" seed="4" result="noise">
            <animate
              attributeName="baseFrequency"
              dur="9s"
              values="0.006 0.02;0.01 0.03;0.006 0.02"
              repeatCount="indefinite"
            />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="12" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <span
        role="img"
        aria-label={text}
        style={{ filter: `url(#${filterId})` }}
        className="font-display block text-[7rem] leading-none font-medium tracking-tight md:text-[9.5rem]"
      >
        {text}
      </span>
    </div>
  )
}
