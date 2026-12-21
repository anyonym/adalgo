// Chapitre 07 — Tri et recherche
// Notions : O(n) vs O(n²), algorithmes classiques, fonctions natives
// Exos 1 à 3 obligatoires — Exos 4 à 6 facultatifs

/**
 * Retourne l'indice de la valeur dans le tableau, ou -1 si absente.
 * Sans .indexOf().
 */
export const rechercheLineaire = (tableau, valeur) => { 
    for (let i = 0; i < tableau.length; i++) {
      if (tableau[i] === valeur) return i
  }
  return -1
}

/**
 * Recherche dichotomique sur un tableau TRIÉ.
 * Retourne l'indice ou -1.
 */
export const rechercheDict = (tableau, valeur) => {
  let gauche = 0
  let droite = tableau.length - 1

  while (gauche <= droite) {
    const milieu = Math.floor((gauche + droite) / 2)
    if (tableau[milieu] === valeur) return milieu
    if (tableau[milieu] < valeur) gauche = milieu + 1
    else droite = milieu - 1
  }
  return -1
}

/**
 * Tri à bulles. Retourne un nouveau tableau trié.
 * Ne modifie pas le tableau original.
 */
export const triBulles = (tableau) => {
    const result = [...tableau] // copie sur un nouveau tableau de travail pour préserver l'intégrité des données
  for (let i = 0; i < result.length; i++) {
    for (let j = 0; j < result.length - i - 1; j++) {
      if (result[j] > result[j + 1]) {
        const temp = result[j]
        result[j] = result[j + 1]
        result[j + 1] = temp
      }
    }
  }
  return result
}

/**
 * [FACULTATIF] Génère un tableau aléatoire de taille éléments,
 * mesure le temps de rechercheLineaire vs rechercheDict
 * avec console.time / console.timeEnd.
 * Pas de test Jest — c'est une exploration.
 */
/**
 * [FACULTATIF] Génère un tableau aléatoire de taille éléments,
 * mesure le temps de rechercheLineaire vs rechercheDict
 * avec console.time / console.timeEnd.
 * Pas de test Jest pour cet exercice — c'est une exploration.
 * @param {number} taille
 */
export const comparerTemps = (taille) => {
  // à compléter
}

/**
 * [FACULTATIF] Refaire les exo 1 et 3 avec les fonctions natives
 * .indexOf() et .sort(). Comparer les deux versions en commentaire.
 */
export const rechercheNative = (tableau, valeur) => { /* à compléter */ }
// [FACULTATIF]
/**
 * [FACULTATIF]
 */
export const triNatif         = (tableau)         => { /* à compléter */ }

/**
 * [FACULTATIF] Réimplémenter les méthodes natives sans les utiliser.
 */
export const myIncludes  = (tableau, valeur)  => { /* à compléter */ }
// [FACULTATIF]
/**
 * [FACULTATIF]
 */
export const myIndexOf   = (tableau, valeur)  => { /* à compléter */ }
// [FACULTATIF]
/**
 * [FACULTATIF]
 */
export const myStartsWith = (chaine, prefixe) => { /* à compléter */ }
