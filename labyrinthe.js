import * as THREE from "three";
import { empreinte, hauteurDe } from "./formes.js";

// Construit le sol et les murs à partir de la grille (voir data/labyrinthe.js).
// Renvoie :
//   murs         l'objet 3D qui contient tous les murs (utile pour le clic)
//   boites       la zone occupée par chaque mur (utile pour les collisions)
//   reconstruire à appeler quand la grille ou la forme des blocs a changé (mode édition des murs) :
//                redessine les murs et remet à jour `boites`, qui est modifiée sur place
export function construireLabyrinthe(scene, { grille, TAILLE_CASE, HAUTEUR_MUR }, chargeur) {
    const lignes = grille.length;
    const colonnes = Math.max(...grille.map((ligne) => ligne.length));

    // --- Sol : un seul grand plan, avec le parquet répété une fois par case ---

    const textureSol = chargeur.load("assets/textures/parquet.jpg");
    textureSol.colorSpace = THREE.SRGBColorSpace;
    textureSol.wrapS = textureSol.wrapT = THREE.RepeatWrapping;
    textureSol.repeat.set(colonnes, lignes);

    const sol = new THREE.Mesh(
        new THREE.PlaneGeometry(colonnes * TAILLE_CASE, lignes * TAILLE_CASE),
        new THREE.MeshStandardMaterial({ map: textureSol, roughness: 0.8 })
    );
    sol.rotation.x = -Math.PI / 2;   // à plat
    // Les cases sont centrées sur x * TAILLE_CASE : on décale le plan d'une demi-case
    sol.position.set((colonnes - 1) * TAILLE_CASE / 2, 0, (lignes - 1) * TAILLE_CASE / 2);
    scene.add(sol);

    // --- Murs : tous dessinés en une seule fois (InstancedMesh) ---

    const textureMur = chargeur.load("assets/textures/pierre.jpg");
    textureMur.colorSpace = THREE.SRGBColorSpace;
    textureMur.wrapS = textureMur.wrapT = THREE.RepeatWrapping;
    textureMur.repeat.set(2, 1);

    // Une instance par case de la grille au maximum : on ne dessine que les `count` premières
    const murs = new THREE.InstancedMesh(
        new THREE.BoxGeometry(TAILLE_CASE, HAUTEUR_MUR, TAILLE_CASE),
        new THREE.MeshStandardMaterial({ map: textureMur }),
        lignes * colonnes
    );

    const matrice = new THREE.Matrix4();
    const position = new THREE.Vector3();
    const sansRotation = new THREE.Quaternion();
    const echelle = new THREE.Vector3();
    const boites = [];

    function reconstruire() {
        boites.length = 0;
        let n = 0;
        grille.forEach((ligne, z) => {
            ligne.forEach((valeur, x) => {
                if (valeur !== 1) return;

                // Un mur plein remplit sa case ; un bloc réduit (voir formes.js) se place dans sa case
                const bloc = empreinte(x, z, TAILLE_CASE);
                const hauteur = hauteurDe(x, z, HAUTEUR_MUR);
                const cx = x * TAILLE_CASE + bloc.centreX;
                const cz = z * TAILLE_CASE + bloc.centreZ;

                // La forme de base est un mur plein : on la déforme pour obtenir le bloc
                position.set(cx, hauteur / 2, cz);
                echelle.set(bloc.largeur / TAILLE_CASE, hauteur / HAUTEUR_MUR, bloc.profondeur / TAILLE_CASE);
                matrice.compose(position, sansRotation, echelle);
                murs.setMatrixAt(n++, matrice);

                boites.push(new THREE.Box3(
                    new THREE.Vector3(cx - bloc.largeur / 2, 0, cz - bloc.profondeur / 2),
                    new THREE.Vector3(cx + bloc.largeur / 2, hauteur, cz + bloc.profondeur / 2)
                ));
            });
        });
        murs.count = n;
        murs.instanceMatrix.needsUpdate = true;
        murs.computeBoundingSphere();
    }

    reconstruire();
    scene.add(murs);

    return { murs, boites, reconstruire };
}
