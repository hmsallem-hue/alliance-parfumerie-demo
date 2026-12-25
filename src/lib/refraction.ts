/* Re-scan [data-refract] once React has mounted: refraction.js runs as a
   plain script, before the app has rendered its glass elements. */
type RefractApi = { refresh: () => void }

export function refreshLiquidGlass() {
  const api = (window as unknown as { LiquidGlassRefraction?: RefractApi }).LiquidGlassRefraction
  api?.refresh()
}
