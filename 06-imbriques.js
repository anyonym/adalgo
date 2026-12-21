// Chapitre 06 — Tableaux d'objets imbriqués
// Notions : propriétés de type tableau, accès en profondeur
// Exos 1 à 3 obligatoires — Exos 4 et 5 facultatifs

/**
 * Reçoit un tableau de { nom, prenoms } où prenoms est un tableau de strings.
 * Retourne un tableau plat contenant tous les prénoms.
 * @param {{ nom: string, prenoms: string[] }[]} personnes
 * @returns {string[]}
 * @example tousLesPrenoms([
 *   { nom: "Lovelace", prenoms: ["Ada", "Augusta"] },
 *   { nom: "Hopper", prenoms: ["Grace"] }
 * ]) → ["Ada", "Augusta", "Grace"]
 */
export const tousLesPrenoms = (personnes) => {
  const resultat = []

  for (const personne of personnes) {
    for (const prenom of personne.prenoms) {
      resultat.push(prenom)
    }
  }
  return resultat
}

/**
 * Reçoit un tableau de { nom, notes } où notes est un tableau de nombres.
 * Retourne un tableau de { nom, total } avec le total des notes de chaque étudiante.
 * @param {{ nom: string, notes: number[] }[]} etudiantes
 * @returns {{ nom: string, total: number }[]}
 * @example totalPoints([
 *   { nom: "Ada", notes: [12, 15, 18] },
 *   { nom: "Grace", notes: [10, 14] }
 * ]) → [{ nom: "Ada", total: 45 }, { nom: "Grace", total: 24 }]
 */
export const totalPoints = (etudiantes) => {
  const resultat = [];

  for (const etudiante of etudiantes) {
    let total = 0

    for (const note of etudiante.notes) {
      total += note
    }
    const nouvelleEtudiante = {
      nom: etudiante.nom,
      total: total
    }
    resultat.push(nouvelleEtudiante);
  }
  return resultat
}

/**
 * Reçoit un tableau de { nom, competences } où competences est un tableau de strings.
 * Retourne les noms des étudiantes qui ont la compétence demandée.
 * @param {{ nom: string, competences: string[] }[]} etudiantes
 * @param {string} competence
 * @returns {string[]}
 * @example aMaitriseCompetence([
 *   { nom: "Ada", competences: ["HTML", "CSS", "JS"] },
 *   { nom: "Grace", competences: ["HTML", "Python"] }
 * ], "JS") → ["Ada"]
 */
export const aMaitriseCompetence = (etudiantes, competence) => {
  const resultat = []

  for (const etudiante of etudiantes) {
    let trouvee = false

    for (const competenceActuelle of etudiante.competences) {
      if (competenceActuelle === competence) {
        trouvee = true
      }
    }

    if (trouvee === true) {
      resultat.push(etudiante.nom)
    }
  }
  return resultat
}

/**
 * [FACULTATIF]
 * Reçoit un tableau de { nom, taches } où taches est un tableau de { titre, terminee }.
 * Retourne les noms des projets qui ont au moins une tâche non terminée.
 * @param {{ nom: string, taches: { titre: string, terminee: boolean }[] }[]} projets
 * @returns {string[]}
 * @example projetsEnRetard([
 *   { nom: "Adapage", taches: [{ titre: "HTML", terminee: true }, { titre: "CSS", terminee: false }] },
 *   { nom: "AdaQuiz", taches: [{ titre: "JSON", terminee: true }] }
 * ]) → ["Adapage"]
 */
export const projetsEnRetard = (projets) => {
  const enRetard = [];
  
  for (const projet of projets) {
    for (const tache of projet.taches) {
      if (!tache.terminee) {
        enRetard.push(projet.nom)
        break // évite d'ajouter 2 fois le même projet
      }
    }
  }
  return enRetard
}


/**
 * [FACULTATIF]
 * Reçoit un tableau de { nom, notes } où notes est un tableau de nombres.
 * Calcule la moyenne de chaque étudiante, puis retourne :
 * - meilleure : le nom de celle avec la moyenne la plus haute
 * - moinsBonne : le nom de celle avec la moyenne la plus basse
 * - moyenneGenerale : la moyenne des moyennes individuelles
 * @param {{ nom: string, notes: number[] }[]} etudiantes
 * @returns {{ meilleure: string, moinsBonne: string, moyenneGenerale: number }}
 * @example resumePromo([
 *   { nom: "Ada", notes: [18, 16, 20] },
 *   { nom: "Grace", notes: [12, 14, 10] },
 *   { nom: "Alan", notes: [15, 15, 15] }
 * ]) → { meilleure: "Ada", moinsBonne: "Grace", moyenneGenerale: 15 }
 */
export const resumePromo = (etudiantes) => {

  // 1. Vérifier que le tableau contient des étudiantes
  if (etudiantes.length === 0) {
    throw new Error("La promotion est vide");
  }

  // 2. Initialiser les variables
  let meilleure = "";
  let moinsBonne = "";

  let moyenneMax = -Infinity;
  let moyenneMin = Infinity;

  let sommeDesMoyennes = 0;

  // 3. Parcourir toutes les étudiantes
  for (let i = 0; i < etudiantes.length; i++) {

    const etudiante = etudiantes[i];

    // Vérifier que l'étudiante possède des notes
    if (etudiante.notes.length === 0) {
      throw new Error("Une étudiante ne possède aucune note");
    }

    // 4. Calculer la somme des notes
    let sommeNotes = 0;

    for (let j = 0; j < etudiante.notes.length; j++) {
      sommeNotes = sommeNotes + etudiante.notes[j];
    }

    // 5. Calculer la moyenne individuelle
    const moyenneEtudiante = sommeNotes / etudiante.notes.length;

    // 6. Ajouter cette moyenne à la somme générale
    sommeDesMoyennes = sommeDesMoyennes + moyenneEtudiante;

    // 7. Rechercher la meilleure moyenne
    if (moyenneEtudiante > moyenneMax) {
      moyenneMax = moyenneEtudiante;
      meilleure = etudiante.nom;
    }

    // 8. Rechercher la moins bonne moyenne
    if (moyenneEtudiante < moyenneMin) {
      moyenneMin = moyenneEtudiante;
      moinsBonne = etudiante.nom;
    }
  }

  // 9. Calculer la moyenne générale
  const moyenneGenerale = sommeDesMoyennes / etudiantes.length;

  // 10. Retourner le résultat
  return {
    meilleure: meilleure,
    moinsBonne: moinsBonne,
    moyenneGenerale: moyenneGenerale
  };
};
