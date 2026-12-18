# Maze Museum

Un musée en 3D, en forme de labyrinthe, que l'on visite dans le navigateur.
Réalisé avec [Three.js](https://threejs.org/), sans étape de build. Évolutions prévues : [EVOLUTIONS.md](EVOLUTIONS.md).

## Lancer le site

Le site doit être servi par un petit serveur local : ouvert en double-cliquant sur `index.html`, il ne fonctionne pas. Au choix, depuis le dossier du projet :

- **VS Code** : extension « Live Server », puis clic droit sur `index.html` → *Open with Live Server*
- **Python** : `python -m http.server 8000`, puis ouvrir <http://localhost:8000>

Aucune connexion internet n'est nécessaire. Pour les tests, `index.html?debug` donne accès aux objets du musée dans la console du navigateur (`window.musee`).

## Commandes

Dans le musée :

| Action | Touches |
|---|---|
| Avancer / reculer | ↑ ↓ ou Z S (W S en QWERTY) |
| Tourner | ← → ou Q D (A D en QWERTY) |
| Regarder autour de soi | glisser la souris |
| Longer un tableau | ← → quand on est proche et face à lui ; Maj + ← → pour tourner quand même |
| Ouvrir une œuvre | clic sur le tableau |
| Réglages (souris, longement des tableaux) | bouton ⚙ en haut à droite |
| Mode édition des œuvres (sur ordinateur) | bouton ⚙, puis « Mode édition des œuvres » |

Dans le musée, sur téléphone et tablette, en paysage (verrouillé automatiquement sur Android ; sur iPhone et iPad, un écran demande de tourner l'appareil) :

| Action | Geste |
|---|---|
| Avancer / reculer, tourner | joystick en bas à gauche ; plus on l'écarte du centre, plus on va vite |
| Regarder autour de soi | glisser le doigt |
| Longer un tableau | joystick à gauche ou à droite quand on est proche et face à lui |
| Ouvrir une œuvre | toucher le tableau |
| Réglages (regard, longement des tableaux) | bouton ⚙ en haut à droite |

Dans une œuvre :

| Action | Touches |
|---|---|
| Image suivante / précédente (album) | → ← ou les flèches à l'écran |
| Zoomer | molette, pincement, double clic ou double tap ; glisser pour déplacer l'image |
| Plein écran | bouton en haut à droite, ou F |
| Titre et description | bouton « i » en haut à gauche, ou I |
| Revenir au musée | Échap, la croix ✕ ou le bouton retour du navigateur |

Chaque œuvre a une adresse à partager, par exemple `index.html#oeuvre-5`.

## Organisation des fichiers

```
index.html          le musée 3D et la visionneuse des œuvres

css/
  musee.css         musée, écran titre, aide
  visionneuse.css   visionneuse des œuvres
  edition.css       mode édition des œuvres

js/
  main.js           point d'entrée : assemble les modules ci-dessous
  visionneuse.js    fenêtre d'une œuvre : images, description, adresse #oeuvre-…
  zoom.js           zoom et déplacement de l'image
  edition/
    edition.js      mode édition : déplacer, redimensionner et renommer les œuvres
    verification.js repère les tableaux mal accrochés
    export.js       écrit le fichier oeuvres.js à télécharger
  musee/
    scene.js        caméra, rendu, redimensionnement de la fenêtre
    chargement.js   écran titre et progression du chargement
    lumieres.js     lumières et cycle du soleil
    ciel.js         ciel
    labyrinthe.js   sol et murs, construits à partir du plan
    controles.js    clavier, souris, doigt et déplacement
    joystick.js     joystick affiché sur téléphone et tablette
    paysage.js      impose le paysage sur téléphone et tablette
    collisions.js   empêche de traverser les murs
    proximite.js    détecte le tableau devant lequel se trouve le visiteur
    transition.js   tourne la caméra vers le tableau avant d'ouvrir une œuvre
    reglages.js     réglages du visiteur, mémorisés dans le navigateur
    oeuvres.js      accroche les tableaux et détecte le clic
    emplacement.js  position d'un tableau à partir de sa case et de son mur
    textures-progressives.js  charge les images de bonne qualité à l'approche des tableaux

data/               le contenu, séparé du code
  oeuvres.js        liste des œuvres
  labyrinthe.js     plan du labyrinthe et point de départ

assets/
  textures/         murs, sol, ciel
  oeuvres/
    hd/             images originales, jamais modifiées (dossier à créer pour les nouvelles images)
    zoom/           versions de la visionneuse (générées)
    musee/          versions du musée 3D (générées)
    vignettes/      vignettes du démarrage (générées)

outils/
  reduire-images.py génère les versions allégées des images

vendor/             Three.js 0.160.0, à ne pas modifier
```

## Ajouter une œuvre

1. Copier l'image originale (`.jpg`) dans `assets/oeuvres/hd/` (créer ce dossier s'il n'existe pas).
2. Générer ses versions allégées (nécessite Pillow : `pip install Pillow`) :
   ```
   python outils/reduire-images.py
   ```
3. Ajouter une entrée dans [data/oeuvres.js](data/oeuvres.js), avec un numéro `id` pas encore utilisé. Les champs sont décrits en haut du fichier.
4. Ajuster la place, la taille et les textes directement dans le musée : voir ci-dessous.

Par exemple, `case: [2, 1], mur: "sud"` accroche le tableau sur le mur sud de la case colonne 2, ligne 1.
Pour un album, suivre les étapes 1 et 2 pour chaque image, puis les lister dans le champ `images`, avec leurs légendes.

## Modifier les œuvres dans le musée

Sur ordinateur, ouvrir les réglages (bouton ⚙), puis « Mode édition des œuvres ». On se déplace comme d'habitude, mais un clic choisit le tableau au lieu de l'ouvrir.

| Action | Commande |
|---|---|
| Choisir un tableau | clic ; Échap pour ne plus en choisir |
| Déplacer, changer la hauteur d'accrochage | glisser le tableau, sur son mur ou sur un autre |
| Changer la taille | molette sur le tableau choisi, ou largeur et hauteur dans le panneau |
| Modifier le titre, la description, les légendes d'un album | champs du panneau |
| Annuler les changements d'une œuvre | « Rétablir cette œuvre » |

Un contour rouge signale un tableau qui passe sous le sol, sort de son mur ou en chevauche un autre ; le panneau explique comment le corriger.

Pour garder les changements, cliquer sur « Exporter oeuvres.js », puis remplacer `data/oeuvres.js` par le fichier téléchargé. Sans cela, ils sont perdus au rechargement de la page.

## Modifier le labyrinthe

Dans [data/labyrinthe.js](data/labyrinthe.js), `1` est un mur et `0` un passage. Chaque case mesure 4 m.

Après un changement, ouvrir la console du navigateur (F12) : le musée y signale les tableaux dont la case n'est plus un passage, ou qui n'ont plus de mur derrière eux. Les replacer avec le mode édition, ou en changeant `case` et `mur` dans `data/oeuvres.js`.

## Crédits

- Ciel : d'après [Belfast Sunset (Pure Sky)](https://polyhaven.com/a/belfast_sunset_puresky), Poly Haven, licence CC0
- [Three.js](https://threejs.org/) 0.160.0, licence MIT
