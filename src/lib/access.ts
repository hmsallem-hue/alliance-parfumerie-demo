/* Access gate for the demo. Only a SHA-256 digest of the code is stored here,
   never the code itself. This is a client-side gate: it keeps casual visitors
   out, but the bundle is public, so it is not real security. */
export const ACCESS_HASH = '51d1c59a95c2d6815f199ea54dd9488a6f159ee136baace1483fa4a1e39fa929'
export const ACCESS_KEY = 'alliance-demo-access'

export async function sha256Hex(text: string): Promise<string> {
  const bytes = new TextEncoder().encode(text)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('')
}

export async function checkAccessCode(code: string): Promise<boolean> {
  return (await sha256Hex(code.trim())) === ACCESS_HASH
}

export function isUnlocked(): boolean {
  return window.localStorage.getItem(ACCESS_KEY) === ACCESS_HASH
}

export function unlock(): void {
  window.localStorage.setItem(ACCESS_KEY, ACCESS_HASH)
}
