{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)]
  const RAYONS = { produits: 'En rayon', parfum: 'Parfum', maquillage: 'Maquillage', soins: 'Soins', ongles: 'Ongles', cheveux: 'Cheveux' }
  const ANCIENS = { parfums: 'parfum' }

  // Ma liste : gardée sur l'appareil, envoyée par message Instagram.
  const CLE_LISTE = 'alliance-liste'
  let liste = []
  try { liste = JSON.parse(localStorage.getItem(CLE_LISTE)).filter(id => PRODUITS.some(p => p.id === id)) } catch {}
  const etiquette = p => p.prix
    ? p.prix.map(x => `<span class="prix">${x}<span class="hors-ecran"> dinars</span></span>`).join('')
    : '<span class="sans-prix">Prix en boutique</span>'
  const fiche = p => `<li class="produit" data-id="${p.id}">
    <div class="photo"><img src="img/p/${p.id}.webp" width="600" height="750" loading="lazy" alt="${p.marque}, ${p.nom}"></div>
    <p class="marque">${p.marque}</p><h3>${p.nom}</h3><p class="tarif">${etiquette(p)}</p>
    <button type="button" class="ajouter" aria-label="Ajouter ${p.marque} ${p.nom} à ma liste" aria-pressed="false"></button></li>`

  const grille = $('#grille'), dialogue = $('.liste')
  grille.innerHTML = PRODUITS.map(fiche).join('')
  $('#tablette').innerHTML = ['mascaras', 'sprays', 'supernova', 'correcteur'].map(id => PRODUITS.find(p => p.id === id)).map(p =>
    `<li><a href="#maquillage"><img src="img/p/${p.id}.webp" width="600" height="750" loading="lazy" alt=""><span class="bord"><span class="nom-produit">${p.nom}</span><span class="tarif">${etiquette(p)}</span></span></a></li>`).join('')

  const peindre = () => {
    $$('[data-compte]').forEach(e => { e.textContent = liste.length })
    $$('.produit').forEach(li => {
      const oui = liste.includes(li.dataset.id), b = $('.ajouter', li)
      b.setAttribute('aria-pressed', oui); b.textContent = oui ? 'Dans ma liste' : 'Ajouter'
    })
    $('ul', dialogue).innerHTML = liste.map(id => PRODUITS.find(p => p.id === id)).map(p =>
      `<li><img src="img/p/${p.id}.webp" width="600" height="750" alt=""><span><b>${p.marque}</b> ${p.nom}</span><button type="button" data-retirer="${p.id}" aria-label="Retirer ${p.nom}">Retirer</button></li>`).join('')
    $('.vide').hidden = liste.length > 0; $('.liste-pied').hidden = !liste.length
    try { localStorage.setItem(CLE_LISTE, JSON.stringify(liste)) } catch {}
  }
  const basculer = id => { liste = liste.includes(id) ? liste.filter(x => x !== id) : [...liste, id]; peindre() }
  grille.addEventListener('click', e => { if (e.target.matches('.ajouter')) basculer(e.target.closest('li').dataset.id) })
  $('.ouvre-liste').addEventListener('click', () => dialogue.showModal())
  $('.ferme').addEventListener('click', () => dialogue.close())
  dialogue.addEventListener('click', e => {
    if (e.target === dialogue) dialogue.close()
    if (e.target.dataset.retirer) { basculer(e.target.dataset.retirer); $('.ferme').focus() }
  })
  $('.envoyer').addEventListener('click', async () => {
    const texte = 'Bonjour Alliance plus, est-ce que vous avez :\n' + liste.map(id => PRODUITS.find(p => p.id === id)).map(p => `- ${p.marque}, ${p.nom}`).join('\n')
    const copie = navigator.clipboard?.writeText(texte)
    window.open('https://ig.me/m/__alliance.plus__', '_blank', 'noopener')
    try { if (!copie) throw 0; await copie; $('#etat-liste').textContent = 'Message copié. Collez-le dans la conversation Instagram.' }
    catch { $('#etat-liste').textContent = 'La copie n’a pas marché. Écrivez-nous les noms des produits sur Instagram.' }
  })
  peindre()

  // Deux pages dans un document : #accueil et #produits (ou un rayon). Les autres ancres défilent.
  const vues = $$('[data-vue]')
  const aller = () => {
    let h = location.hash.slice(1); h = ANCIENS[h] ?? h
    const rayon = Object.hasOwn(RAYONS, h), avant = document.body.dataset.page
    const cible = !rayon && h && h !== 'accueil' ? document.getElementById(h) : null
    const nom = rayon ? 'produits' : cible ? cible.closest('[data-vue]')?.dataset.vue ?? avant : 'accueil'
    vues.forEach(v => { v.hidden = v.dataset.vue !== nom })
    document.body.dataset.page = nom
    document.title = rayon ? `${RAYONS[h]}, Alliance plus` : 'Alliance plus, haute parfumerie'
    if (rayon) {
      $('#titre-rayon').textContent = RAYONS[h]
      $$('.produit').forEach(li => { li.hidden = h !== 'produits' && PRODUITS.find(p => p.id === li.dataset.id).rayon !== h })
      $$('.filtres a').forEach(a => a.getAttribute('href') === '#' + h ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'))
    }
    $('nav a').toggleAttribute('aria-current', nom === 'produits')
    if (cible) cible.scrollIntoView({ behavior: 'smooth' })
    else if (nom !== avant || !rayon) scrollTo({ top: 0, behavior: 'instant' })
  }
  addEventListener('hashchange', aller)
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); aller() } })
  aller()

  // Bandeau : on répète le texte jusqu'à couvrir l'écran, puis on double pour une boucle sans saut.
  const bandeau = document.querySelector('.bandeau'), ruban = bandeau.querySelector('.ruban'), tour = ruban.firstElementChild
  const poser = () => {
    const l = tour.offsetWidth
    if (!l) return
    const n = Math.ceil(innerWidth / l)
    ruban.replaceChildren(tour, ...Array.from({ length: 2 * n - 1 }, () => tour.cloneNode(true)))
    ruban.style.setProperty('--duree', n * l / 55 + 's')
  }
  bandeau.addEventListener('click', () => bandeau.setAttribute('aria-pressed', bandeau.getAttribute('aria-pressed') !== 'true'))
  addEventListener('resize', poser); addEventListener('ouvert', poser)
  document.fonts.ready.then(poser); poser()

  // Code d'accès
  const porte = document.querySelector('.porte'), code = document.getElementById('code'), faux = document.getElementById('faux')
  porte.addEventListener('submit', async e => {
    e.preventDefault()
    if (await ouvrir(code.value)) { dispatchEvent(new Event('ouvert')); aller() }
    else { faux.textContent = 'Ce code ne marche pas. Vérifiez-le et réessayez.'; code.setAttribute('aria-invalid', 'true'); code.focus() }
  })
  code.addEventListener('input', () => { faux.textContent = ''; code.removeAttribute('aria-invalid') })
}
