import type { Category } from '../data/products'

type Props = { category: Category; tint: string }

/* Flat vector packaging drawn in SVG, so the demo needs no product photos.
   Each product keeps its tint; replace with real packshots later. */
export function ProductVisual({ category, tint }: Props) {
  const gradId = `grad-${category}-${tint.slice(1)}`
  const gradient = (
    <linearGradient id={gradId} x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor={tint} stopOpacity="0.5" />
      <stop offset="0.45" stopColor="#ffffff" stopOpacity="0.75" />
      <stop offset="1" stopColor={tint} stopOpacity="0.9" />
    </linearGradient>
  )

  if (category === 'soin') {
    return (
      <svg viewBox="0 0 120 160" className="h-full w-full" aria-hidden="true">
        <defs>{gradient}</defs>
        <rect x="18" y="40" width="84" height="26" rx="6" fill="#2b1d24" />
        <rect x="14" y="66" width="92" height="82" rx="20" fill={`url(#${gradId})`} />
        <rect x="14" y="66" width="92" height="82" rx="20" fill="none" stroke="#ffffff" strokeOpacity="0.6" />
      </svg>
    )
  }

  if (category === 'maquillage') {
    return (
      <svg viewBox="0 0 120 160" className="h-full w-full" aria-hidden="true">
        <defs>{gradient}</defs>
        <rect x="26" y="22" width="68" height="120" rx="14" fill={`url(#${gradId})`} />
        <rect x="26" y="22" width="68" height="120" rx="14" fill="none" stroke="#ffffff" strokeOpacity="0.6" />
        <circle cx="60" cy="82" r="22" fill={tint} fillOpacity="0.85" />
        <circle cx="52" cy="74" r="6" fill="#ffffff" fillOpacity="0.55" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 120 160" className="h-full w-full" aria-hidden="true">
      <defs>{gradient}</defs>
      <rect x="50" y="16" width="20" height="20" rx="2" fill="#c9a46a" />
      <rect x="42" y="4" width="36" height="16" rx="4" fill="#c9a46a" />
      <rect x="22" y="34" width="76" height="118" rx="16" fill={`url(#${gradId})`} />
      <rect x="22" y="34" width="76" height="118" rx="16" fill="none" stroke="#ffffff" strokeOpacity="0.6" />
      <rect x="30" y="72" width="60" height="72" rx="10" fill={tint} fillOpacity="0.55" />
    </svg>
  )
}
