# Ondine — démo parfumerie & cosmétiques

Site de démonstration (nom et contenus provisoires). Stack : React 19, Vite 8, TypeScript,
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
- **Logo liquide** : texte « Ondine » déformé par un `feTurbulence` animé (SVG, sans WebGL).
- **Surfaces verre** : classe `.glass` (flou, saturation, reflet) pour la barre de navigation et les cartes.
- **Collection** : filtre par catégorie, cartes produit, ajout au panier avec compteur et tiroir.
- **Footer** : newsletter fictive.

## Skills de design (`.claude/skills`, `.agents/skills`)

- `emil-design-eng` — Emil Kowalski (MIT), micro-interactions et détails d'interface.
- `taste-*` — TasteSkill (MIT), règles anti-« slop » pour l'UI.

## À faire avant une vraie mise en ligne

- Remplacer « Ondine », les textes et les prix par ceux du client.
- Remplacer les visuels vectoriels des produits par de vraies photos détourées.
- Brancher le panier et la newsletter sur le vrai backend.
