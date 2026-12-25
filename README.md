# Alliance parfumerie — démo parfumerie & cosmétiques

Site de démonstration (nom et contenus provisoires) pour Alliance parfumerie. Stack : React 19, Vite 8, TypeScript,
Tailwind CSS 4, motion, three.js + React Three Fiber, ShaderGradient.

## Lancer

```bash
npm install
npm run dev     # développement
npm run build   # vérification TypeScript + build de production
```

## Ce qui est dans la démo

- **Hero** : fond animé `@shadergradient/react` (waterPlane) et flacon 3D en React Three Fiber
  (verre en transmission, liquide, capsule dorée, rotation suivant le pointeur).
- **Logo liquide** : port du mode `liquid-logo` de rocaille-shader (MIT) en R3F : déformation radiale suivant le pointeur, aberration chromatique, respiration au repos. Le logo est dessiné en canvas (« Alliance » / « parfumerie »).
- **Liquid glass** : tokens et primitive `.glass` (rim, sheen, fallbacks), `refraction.js` vendorisé dans `public/liquid-glass/`. Dans Chromium, la nav et le CTA réfractent l'arrière-plan. Safari et Firefox gardent le flou simple : le mode « mirror » du script demande une source statique, or le fond est un canvas WebGL. Les cartes produit restent opaques.
- **Collection** : filtre par catégorie, cartes produit, ajout au panier avec compteur et tiroir.
- **Footer** : newsletter fictive.

## Skills de design (`.claude/skills`, `.agents/skills`)

- `emil-design-eng` — Emil Kowalski (MIT), micro-interactions et détails d'interface.
- `taste-*` — TasteSkill (MIT), règles anti-« slop » pour l'UI.
- `react-three-fiber` — R3F (MIT, freshtechbro/claudedesignskills), pour la scène 3D.
- `liquid-glass` — Apple Liquid Glass (MIT, xenitV1/liquid-glass-skill), tokens et refraction web.
- `rocaille-shader` — Rocaille (MIT, tdimino/claude-code-minoan), mode « liquid-logo ».
- ShaderGradient : pas de skill ; la bibliothèque `@shadergradient/react` est utilisée comme dépendance.

## À faire avant une vraie mise en ligne

- Remplacer le nom « Alliance parfumerie » provisoire, les textes et les prix par ceux du client.
- Remplacer les visuels vectoriels des produits par de vraies photos détourées.
- Brancher le panier et la newsletter sur le vrai backend.
