const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)]
const vue = $('#contenu'), html = document.documentElement
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData
const par = id => PARFUMS.find(p => p.id === id)
const dt = n => `${n} DT`
const prix = p => p.prix ? `<span class="prix">${dt(p.prix)}</span>` : '<span class="prix attente">Prix à confirmer</span>'
const resume = p => p.notes || [p.tete, p.coeur, p.fond].filter(Boolean).map((n, i) => { const m = n.split(', ')[0]; return i && !/^(Aki|Ambrof)/.test(m) ? m[0].toLowerCase() + m.slice(1) : m }).join(', ')

/* panier */
let panier = {}
try { panier = JSON.parse(localStorage.getItem('alliance-panier')) || {} } catch {}
for (const id in panier) if (!par(id)?.prix || !(panier[id] > 0)) delete panier[id]
const total = () => Object.entries(panier).reduce((t, [id, n]) => t + par(id).prix * n, 0)
function garder() {
  try { localStorage.setItem('alliance-panier', JSON.stringify(panier)) } catch {}
  const n = Object.values(panier).reduce((a, b) => a + b, 0)
  $('#compte').textContent = n ? `(${n})` : ''
}
const bouton = p => p.prix ? `<button class="ajout" type="button" data-ajout="${p.id}" aria-label="Ajouter ${p.nom} au panier">Ajouter</button>` : ''

/* pages */
const accueil = () => `
<section class="ouverture" aria-label="Risk Comète, disponible chez Alliance Plus">
  <canvas class="halo" width="96" height="80" aria-hidden="true"></canvas>
  <video class="film" muted playsinline preload="auto" poster="video/ouverture-${calme ? 'fin' : 'debut'}.webp" width="704" height="1280" aria-label="Un cavalier et une comète passent derrière le coffret Risk Comète, sur un désert de sel"><source src="video/ouverture.mp4" type="video/mp4"></video>
  <div class="mots"><h1>Risk Comète</h1><p>Poire, rose et coco sur un fond de santal. Le parfum d’ASSAF qui ouvre nos fêtes.</p>
    <div class="actions"><a class="btn" href="#/parfums">Découvrir les parfums</a><a class="lien" href="#/parfum/risk-comete">Voir Risk Comète</a></div></div>
  <div class="commandes"><button type="button" data-revoir hidden>Revoir</button><button type="button" data-son aria-pressed="false">Activer le son</button></div>
</section>
${SCENES.map(s => { const L = PARFUMS.filter(p => p.scene === s.id); return `
<section class="scene ${s.id}" id="${s.id}" aria-labelledby="t-${s.id}">
  <div class="titre"><h2 id="t-${s.id}">${s.titre}</h2><p>${s.texte}</p></div>
  <div class="marche" tabindex="0" role="group" aria-label="${s.titre}, ${L.length} parfums"><div class="pano" style="--n:${L.length}">
    <picture>${s.id === 'minuit' ? '<source media="(min-width:900px)" srcset="img/pano-comete-large.webp" width="2400" height="1350">' : ''}<img src="img/${s.img}.webp" ${L.length === 2 ? 'width="1640" height="1640"' : L.length === 3 ? 'width="2400" height="1600"' : 'width="3040" height="1520"'} alt="" loading="lazy" decoding="async"></picture>
    <ul>${L.map(p => `<li><a href="#/parfum/${p.id}"><span class="place" aria-hidden="true"></span><span class="nom">${p.nom}</span><span class="taille">${p.ml} ml</span>${prix(p)}</a>${bouton(p)}</li>`).join('')}</ul>
  </div></div>
</section>` }).join('')}${jour('h2', 'Plein jour')}`
const jour = (h, titre) => `
<section class="jour" id="jour" aria-labelledby="t-jour"><${h} id="t-jour">${titre}</${h}><p>Le teint, les mains, les ongles : les soins et cosmétiques du moment à la boutique.</p>
  <ul>${JOUR.map(p => `<li><img src="img/${p.img}.webp" width="660" height="740" alt="${p.alt}" loading="lazy"><h3 class="nom">${p.nom}</h3><p>${p.texte}</p></li>`).join('')}</ul></section>`

let filtre = 'Tous'
const parfums = () => `
<section class="liste"><h1>Parfums</h1>
  <div class="filtres" role="group" aria-label="Filtrer">${['Tous', 'Femme', 'Homme', 'Mixte'].map(f => `<button type="button" data-filtre="${f}" aria-pressed="${f === filtre}">${f}</button>`).join('')}</div>
  <ul>${PARFUMS.filter(p => filtre === 'Tous' || p.pour === filtre).map(p => `<li><a href="#/parfum/${p.id}"><img src="img/${p.img}-p.webp" width="180" height="312" alt="" loading="lazy"><span class="nom">${p.nom}</span><span class="notes">${p.notes || p.tete ? resume(p) : 'Notes à confirmer'}</span><span class="taille">${p.pour}, ${p.ml} ml</span>${prix(p)}</a>${bouton(p)}</li>`).join('')}</ul>
</section>`

function fiche(p) {
  const i = PARFUMS.indexOf(p), v = PARFUMS[(i + 1) % PARFUMS.length]
  const N = [['Tête', p.tete], ['Cœur', p.coeur], ['Fond', p.fond], ['Notes', p.notes]].filter(n => n[1])
  return `
<article class="fiche ${p.scene}">
  <img class="portrait" src="img/${p.img}.webp" width="960" height="1664" alt="Étui ${p.nom} d’ASSAF, debout sur un sol de sel">
  <div class="detail"><p class="marque">ASSAF</p><h1>${p.nom}</h1><p class="mot">${p.mot}</p>
    <p class="achat">${prix(p)}<span class="taille">Eau de parfum, ${p.ml} ml, ${p.pour.toLowerCase()}</span></p>
    ${p.prix ? `<button class="btn" type="button" data-ajout="${p.id}">Ajouter au panier</button>` : '<p class="info">Ce parfum est en boutique. Son prix sera affiché dès qu’il est confirmé.</p>'}
    ${N.length ? `<dl>${N.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>` : '<p class="info">Les notes de cette version sont à confirmer avec la boutique.</p>'}
    <a class="lien" href="#/parfum/${v.id}">Parfum suivant : ${v.nom}</a></div>
</article>`
}

let commande = false
function page_panier() {
  const L = Object.entries(panier)
  if (commande) { commande = false; return `<section class="panier"><h1>Merci</h1><p>Ceci est une démonstration : rien n’a été envoyé et rien n’est à payer. Sur le site définitif, la boutique recevra votre commande ici.</p><a class="btn" href="#/parfums">Revenir aux parfums</a></section>` }
  if (!L.length) return `<section class="panier"><h1>Panier</h1><p>Votre panier est vide.</p><a class="btn" href="#/parfums">Choisir un parfum</a></section>`
  return `<section class="panier"><h1>Panier</h1><ul>${L.map(([id, n]) => { const p = par(id); return `<li><img src="img/${p.img}-p.webp" width="180" height="312" alt=""><div><a class="nom" href="#/parfum/${id}">${p.nom}</a><span class="taille">${p.ml} ml, ${dt(p.prix)}</span><div class="quant"><button type="button" data-moins="${id}" aria-label="Retirer un ${p.nom}">−</button><span>${n}</span><button type="button" data-plus="${id}" aria-label="Ajouter un ${p.nom}">+</button></div></div><span class="prix">${dt(p.prix * n)}</span></li>` }).join('')}</ul>
  <p class="total"><span>Total</span><span class="prix">${dt(total())}</span></p><button class="btn" type="button" data-commander>Commander</button></section>`
}

/* film d’ouverture */
let boucle
function film() {
  const o = $('.ouverture'); if (!o) return
  const v = $('video', o), c = $('.halo', o), x = c.getContext('2d'), son = $('[data-son]', o), re = $('[data-revoir]', o)
  // les bords du film prolongent le décor sur grand écran
  const halo = src => { const w = src.videoWidth || src.naturalWidth, h = src.videoHeight || src.naturalHeight; if (!w) return
    const m = Math.round(96 * (v.offsetLeft + v.offsetWidth / 2) / o.offsetWidth)
    x.drawImage(src, 0, 0, w * .05, h, 0, 0, m, 80); x.drawImage(src, w * .95, 0, w * .05, h, m, 0, 96 - m, 80) }
  const suivre = () => { halo(v); boucle = setTimeout(suivre, 80) }
  const im = new Image(); im.onload = () => { if (v.paused) halo(im) }; im.src = v.poster
  const fini = () => { clearTimeout(boucle); o.classList.add('fini'); re.hidden = false; re.textContent = v.currentTime ? 'Revoir' : 'Voir le film' }
  const jouer = () => { o.classList.remove('fini'); re.hidden = true; v.play().then(() => { clearTimeout(boucle); suivre() }).catch(() => { v.poster = im.src = 'video/ouverture-fin.webp'; v.load(); fini() }) }
  v.addEventListener('ended', () => { halo(v); fini() })
  son.onclick = () => { v.muted = !v.muted; son.setAttribute('aria-pressed', !v.muted); son.textContent = v.muted ? 'Activer le son' : 'Couper le son'; if (!v.muted && (v.ended || v.paused)) { v.currentTime = 0; jouer() } }
  re.onclick = () => { v.currentTime = 0; jouer() }
  if (calme) return fini()
  if (!html.classList.contains('verrou')) jouer()
  film.lancer = jouer
}

/* navigation */
let premiere = true
function aller() {
  const [, a = '', b] = location.hash.split('/')
  const p = a === 'parfum' && par(b)
  const dessiner = () => {
    clearTimeout(boucle)
    vue.innerHTML = p ? fiche(p) : a === 'parfums' ? parfums() : a === 'cosmetiques' ? jour('h1', 'Cosmétiques') : a === 'panier' ? page_panier() : accueil()
    document.body.dataset.page = p ? 'fiche' : ['parfums', 'cosmetiques', 'panier'].includes(a) ? a : 'accueil'
    document.title = (p ? p.nom + ', ' : a === 'parfums' ? 'Parfums, ' : a === 'cosmetiques' ? 'Cosmétiques, ' : a === 'panier' ? 'Panier, ' : '') + 'Alliance Plus'
    scrollTo(0, 0); film()
    if (!premiere) vue.focus({ preventScroll: true }); premiere = false
  }
  if (document.startViewTransition && !calme && !premiere) document.startViewTransition(dessiner).ready.catch(() => {}); else dessiner()
}
addEventListener('hashchange', () => { if (location.hash === '#contenu') return vue.focus(); aller() })
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return
  const d = b.dataset
  if (d.ajout) {
    panier[d.ajout] = (panier[d.ajout] || 0) + 1; garder()
    const t = b.dataset.texte ||= b.textContent; b.textContent = 'Ajouté'; b.classList.add('ok'); clearTimeout(b.t); b.t = setTimeout(() => { b.textContent = t; b.classList.remove('ok') }, 1500)
  } else if (d.filtre) { filtre = d.filtre; vue.innerHTML = parfums(); $(`[data-filtre="${filtre}"]`).focus() }
  else if (d.plus || d.moins) {
    const id = d.plus || d.moins; panier[id] += d.plus ? 1 : -1; if (panier[id] < 1) delete panier[id]
    garder(); vue.innerHTML = page_panier(); ($(`[data-${d.plus ? 'plus' : 'moins'}="${id}"]`) || $('.btn', vue)).focus()
  } else if ('commander' in d) { commande = true; panier = {}; garder(); vue.innerHTML = page_panier(); scrollTo(0, 0); vue.focus() }
})
const VU = 'Cette présentation a déjà été ouverte sur cet appareil. Demandez un nouveau code pour la revoir.'
$('.porte').addEventListener('submit', async e => {
  e.preventDefault()
  const r = await ouvrir($('#code').value)
  $('#faux').textContent = r === 'ok' ? '' : r === 'deja' ? VU : 'Ce code n’est pas le bon. Vérifiez le message reçu avec le lien.'
  if (r === 'ok') film.lancer?.(); else $('#code').select()
})
if (html.classList.contains('verrou') && dejaVu()) $('#faux').textContent = VU
garder(); aller()
// Lien direct : ?code=… remplit et valide le code, puis l'efface de l'adresse.
const codeDuLien = new URLSearchParams(location.search).get('code')
if (codeDuLien) {
  history.replaceState(null, '', location.pathname + location.hash)
  if (html.classList.contains('verrou')) { $('#code').value = codeDuLien; $('.porte').requestSubmit() }
}
