// Deux codes, seules leurs empreintes sont ici : VISITE ouvre une seule fois par appareil, le temps de l’onglet ; MAITRE ouvre sans limite.
// Le site est statique : rien n’empêche une ouverture sur un autre appareil ou en navigation privée. Pour couper l’accès, changer VISITE.
const VISITE = '0427fbdb7e2efe19b9a87f25d6220e56ab16ca3fc643568cc132c746496a5950'
const MAITRE = '0657c83e392e2b52cfc927c02077c6fec587182914fae98bc94a968beaa2d6df', MAITRE_ANCIEN = '376e06c0230495f3711abdac5074665ed870d26f8091292af6198f38758621b5'
const lire = (s, c) => { try { return s().getItem(c) } catch { return null } }, noter = (s, c, v) => { try { s().setItem(c, v) } catch {} }
const L = () => localStorage, S = () => sessionStorage
const deverrouiller = () => document.documentElement.classList.remove('verrou')
const dejaVu = () => lire(L, 'alliance-visite') === VISITE
if (lire(L, 'alliance-maitre') === MAITRE || lire(S, 'alliance-visite') === VISITE) deverrouiller()
async function ouvrir(code) {
  const octets = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(code.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '')))
  const e = [...new Uint8Array(octets)].map(b => b.toString(16).padStart(2, '0')).join('')
  if (e === MAITRE || e === MAITRE_ANCIEN) noter(L, 'alliance-maitre', MAITRE)
  else if (e !== VISITE) return 'faux'
  else if (dejaVu()) return 'deja'
  else { noter(L, 'alliance-visite', VISITE); noter(S, 'alliance-visite', VISITE) }
  deverrouiller()
  return 'ok'
}
