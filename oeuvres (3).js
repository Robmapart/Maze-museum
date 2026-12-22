// Liste des œuvres exposées dans le musée.
//
// Pour ajouter une œuvre :
//   1. mettre l'image originale dans assets/oeuvres/hd/
//   2. générer sa version allégée dans assets/oeuvres/musee/ (voir README.md)
//   3. ajouter une entrée ci-dessous
//
// Champs :
//   id           numéro unique, utilisé dans l'adresse : index.html#oeuvre-…
//   image        nom du fichier image accroché au mur (le même dans hd/ et musee/)
//   titre        titre affiché dans l'onglet du navigateur
//   description  texte affiché sous l'œuvre (si vide, le titre est affiché)
//   case         [colonne, ligne] de la case du labyrinthe où se tient le visiteur devant le tableau
//                (la case doit être un passage : voir data/labyrinthe.js)
//   mur          côté de cette case où le tableau est accroché : "nord" (haut du plan), "sud", "est" ou "ouest".
//                Le tableau est centré sur ce mur et orienté vers l'intérieur de la case
//   decalage     (facultatif) décalage le long du mur, en mètres, vers la droite de celui qui regarde le tableau
//                (négatif : vers la gauche). Sans ce champ, le tableau est au milieu de la case
//   accrochage   (facultatif) hauteur du centre du tableau au-dessus du sol, en mètres. Par défaut : 1.6
//   longer       (facultatif) false pour désactiver le déplacement en crabe devant ce tableau :
//                les flèches ← → tournent alors normalement. Par défaut : true
//   largeur, hauteur   taille du tableau, en mètres
//   images       (facultatif) plusieurs images à parcourir avec des flèches, comme un album :
//                [{ image: "…jpg", legende: "…" }, …]. Sans ce champ, seule « image » est montrée.

export const oeuvres = [
    {
        id: 1, image: "dessin1.jpg", titre: "Taïwan", description: "Taïwan, 2016",
        case: [4, 3], mur: "ouest", decalage: -1.8, largeur: 3, hauteur: 2,
    },
    {
        id: 2, image: "dessin2.jpg", titre: "Dessin 2", description: "",
        case: [3, 3], mur: "sud", largeur: 3, hauteur: 2,
    },
    {
        id: 3, image: "dessin3.jpg", titre: "Dessin 3", description: "",
        case: [2, 22], mur: "sud", decalage: -0.15, accrochage: 2, largeur: 2.5, hauteur: 3.61,
    },
    {
        id: 4, image: "dessin4.jpg", titre: "Dessin 4", description: "",
        case: [1, 4], mur: "est", decalage: -0.5, largeur: 3, hauteur: 2,
    },
    {
        id: 5, image: "dessin5.jpg", titre: "Dessin 5", description: "",
        case: [5, 3], mur: "est", accrochage: 1.95, largeur: 11.6, hauteur: 2.1,
    },
    {
        id: 6, image: "dessin6.jpg", titre: "Dessin 6", description: "",
        case: [5, 1], mur: "nord", decalage: 0.25, accrochage: 2, largeur: 2.4, hauteur: 3.83,
    },
    {
        id: 7, image: "dessin7.jpg", titre: "Dessin 7", description: "",
        case: [1, 22], mur: "sud", decalage: -1, accrochage: 2, largeur: 2.4, hauteur: 3.79,
    },
    {
        id: 8, image: "dessin8.jpg", titre: "Dessin 8", description: "",
        case: [1, 3], mur: "est", largeur: 3, hauteur: 2,
    },
    {
        id: 9, image: "dessin9.jpg", titre: "Dessin 9", description: "",
        case: [1, 5], mur: "sud", decalage: 2, largeur: 3, hauteur: 2,
    },
    {
        id: 10, image: "dessin10.jpg", titre: "Dessin 10", description: "",
        case: [7, 5], mur: "est", decalage: 1.9, accrochage: 2, largeur: 7.4, hauteur: 3.7,
    },
    {
        id: 11, image: "dessin11.jpg", titre: "Dessin 11", description: "",
        case: [1, 5], mur: "sud", decalage: -0.4, largeur: 3, hauteur: 2,
    },
    {
        id: 12, image: "dessin12.jpg", titre: "Taïwan", description: "",
        case: [3, 1], mur: "est", decalage: 0.2, largeur: 2, hauteur: 3,
    },
    {
        id: 13, image: "dessin13.jpg", titre: "Dessin 13", description: "",
        case: [3, 2], mur: "est", decalage: -0.5, largeur: 2, hauteur: 3,
    },
    {
        id: 14, image: "dessin14.jpg", titre: "Dessin 14", description: "",
        case: [3, 2], mur: "sud", decalage: -0.05, accrochage: 1.9, largeur: 2, hauteur: 3,
    },
    {
        id: 15, image: "dessin15.jpg", titre: "Dessin 15", description: "",
        case: [5, 15], mur: "ouest", decalage: -1.3, accrochage: 2, largeur: 4.87, hauteur: 3.8,
    },
    {
        id: 16, image: "dessin16.jpg", titre: "Dessin 16", description: "",
        case: [6, 1], mur: "nord", decalage: -0.1, accrochage: 2, largeur: 2.6, hauteur: 3.7,
    },
    {
        id: 17, image: "dessin17.jpg", titre: "Dessin 17", description: "",
        case: [7, 1], mur: "nord", decalage: -0.4, accrochage: 2, largeur: 2.6, hauteur: 3.78,
    },
    {
        id: 18, image: "dessin18.jpg", titre: "Dessin 18", description: "",
        case: [8, 7], mur: "sud", decalage: 1, largeur: 2, hauteur: 3,
    },
    {
        id: 19, image: "dessin19.jpg", titre: "Dessin 19", description: "",
        case: [8, 9], mur: "sud", decalage: 0.65, accrochage: 2.1, largeur: 2, hauteur: 3,
    },
    {
        id: 20, image: "dessin20.jpg", titre: "Dessin 20", description: "",
        case: [5, 14], mur: "est", decalage: 1.7, accrochage: 2, largeur: 10.4, hauteur: 3.73,
    },
    {
        id: 21, image: "dessin21.jpg", titre: "Dessin 21", description: "",
        case: [2, 5], mur: "sud", decalage: 0.5, largeur: 3, hauteur: 2,
    },
    {
        id: 22, image: "dessin22.jpg", titre: "Dessin 22", description: "",
        case: [3, 5], mur: "nord", accrochage: 2, largeur: 10.9, hauteur: 3.71,
    },
    {
        id: 23, image: "dessin23.jpg", titre: "Dessin 23", description: "",
        case: [5, 14], mur: "ouest", decalage: 1.8, accrochage: 2.05, largeur: 7.6, hauteur: 3.39,
    },
    {
        id: 24, image: "dessin24.jpg", titre: "Plan", description: "",
        case: [1, 1], mur: "nord", longer: false, largeur: 2, hauteur: 2,
    },
    {
        id: 25, image: "dessin25.jpg", titre: "Album", description: "",
        case: [2, 2], mur: "sud", accrochage: 1.95, largeur: 3, hauteur: 2,
        images: [
            { image: "dessin25.jpg", legende: "Place Saint-Georges, Paris - 16 mars 2026" },
            { image: "album1.jpg",   legende: "Dessous de pont, Canal de l'ourq - 9 mars 2026" },
            { image: "album2.jpg",   legende: "L'église du village, Villebarou - 2 mars 2026" },
        ],
    },
];
