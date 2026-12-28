// Code de la démo. Seule son empreinte est ici. Il écarte les curieux, ce n'est pas une vraie protection : les fichiers restent publics.
const EMPREINTE = '51d1c59a95c2d6815f199ea54dd9488a6f159ee136baace1483fa4a1e39fa929', CLE = 'alliance-demo-access'
const deverrouiller = () => document.documentElement.classList.remove('verrou')
try { if (localStorage.getItem(CLE) === EMPREINTE) deverrouiller() } catch {}
async function ouvrir(code) {
  const octets = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(code.trim().toLowerCase()))
  if ([...new Uint8Array(octets)].map(b => b.toString(16).padStart(2, '0')).join('') !== EMPREINTE) return false
  try { localStorage.setItem(CLE, EMPREINTE) } catch {}
  deverrouiller()
  return true
}
