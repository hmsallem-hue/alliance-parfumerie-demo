{
  const vues = [...document.querySelectorAll('[data-vue]')]
  const titres = { accueil: 'Alliance parfumerie', parfums: 'Parfums, Alliance parfumerie', soins: 'Soins, Alliance parfumerie' }
  const page = () => document.body.dataset.page
  const montrer = nom => {
    vues.forEach(v => { v.hidden = v.dataset.vue !== nom })
    document.body.dataset.page = nom; document.title = titres[nom]
    document.querySelector('meta[name=theme-color]').content = nom === 'accueil' ? '#3f0113' : '#f4ccc9'
    document.querySelectorAll('nav a').forEach(a => a.getAttribute('href') === '#' + nom ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'))
  }
  // Trois pages dans un seul document : #accueil, #parfums, #soins ; les autres ancres défilent.
  const aller = () => {
    const h = location.hash.slice(1), cible = h ? document.getElementById(h) : null
    const nom = titres[h] ? h : cible?.closest('[data-vue]')?.dataset.vue ?? (cible ? page() : 'accueil')
    const change = nom !== page()
    montrer(nom)
    if (cible) cible.scrollIntoView({ behavior: change ? 'instant' : 'smooth' })
    else scrollTo({ top: 0, behavior: change ? 'instant' : 'smooth' })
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

  const envies = [...document.querySelectorAll('[role=tab]')]
  const choisir = b => envies.forEach(t => {
    const oui = t === b
    t.setAttribute('aria-selected', oui); t.tabIndex = oui ? 0 : -1
    document.getElementById(t.getAttribute('aria-controls')).hidden = !oui
  })
  envies.forEach((b, i) => {
    b.addEventListener('click', () => choisir(b))
    b.addEventListener('keydown', e => {
      const j = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1 }[e.key]
      if (j === undefined) return
      e.preventDefault(); const n = envies[(j + envies.length) % envies.length]; choisir(n); n.focus()
    })
  })

  // Code d'accès
  const porte = document.querySelector('.porte'), code = document.getElementById('code'), faux = document.getElementById('faux')
  porte.addEventListener('submit', async e => {
    e.preventDefault()
    if (await ouvrir(code.value)) { dispatchEvent(new Event('ouvert')); aller() }
    else { faux.textContent = 'Ce code ne marche pas. Vérifiez-le et réessayez.'; code.setAttribute('aria-invalid', 'true'); code.focus() }
  })
  code.addEventListener('input', () => { faux.textContent = ''; code.removeAttribute('aria-invalid') })
}
