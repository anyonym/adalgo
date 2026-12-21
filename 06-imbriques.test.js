import { tousLesPrenoms, totalPoints, aMaitriseCompetence, projetsEnRetard, resumePromo } from "./06-imbriques.js"

// À ce stade tu sais écrire des tests complets.
// Écris tes propres describe et it pour chaque fonction.
// Pense aux cas limites : tableau vide, aucun résultat, un seul élément.

describe("tousLesPrenoms", () => {
  it("récupère tous les prénoms de plusieurs personnes", () => {
    const personnes = [
      { nom: "Lovelace", prenoms: ["Ada", "Augusta"] },
      { nom: "Hopper", prenoms: ["Grace"] }
    ]
    expect(tousLesPrenoms(personnes)).toEqual([
      "Ada",
      "Augusta",
      "Grace"
    ])
  })

  it("retourne un tableau vide si aucun prénom", () => {
    const personnes = []
    expect(tousLesPrenoms(personnes)).toEqual([])
  })

  it("conserve l'ordre des prénoms", () => {
    const personnes = [
      { nom: "Martin", prenoms: ["Paul", "Jean"] },
      { nom: "Durand", prenoms: ["Marie", "Sophie"] }
    ]
    expect(tousLesPrenoms(personnes)).toEqual([
      "Paul",
      "Jean",
      "Marie",
      "Sophie"
    ])
  })
})

describe("totalPoints", () => {
  it("calcule le total des notes de plusieurs étudiantes", () => {
    const etudiantes = [
      { nom: "Ada", notes: [12, 15, 18] },
      { nom: "Grace", notes: [10, 14] }
    ] 
    expect(totalPoints(etudiantes)).toEqual([
      { nom: "Ada", total: 45 },
      { nom: "Grace", total: 24 }
    ])
  })

  it("calcule le total lorsqu'il y a une seule étudiante", () => {
    const etudiantes = [
      { nom: "Ada", notes: [12, 15, 18] }
    ]
    expect(totalPoints(etudiantes)).toEqual([
      { nom: "Ada", total: 45 }
    ])
  })
})

describe("aMaitriseCompetence", () => {
  it("retourne les noms des étudiantes qui possèdent la compétence", () => {
    const etudiantes = [
      { nom: "Ada", competences: ["HTML", "CSS", "JS"] },
      { nom: "Grace", competences: ["HTML", "Python"] }
    ]
    expect(aMaitriseCompetence(etudiantes, "JS")).toEqual([
      "Ada"
    ])
  })

  it("retourne plusieurs noms si plusieurs étudiantes possèdent la compétence", () => {
    const etudiantes = [
      { nom: "Ada", competences: ["HTML", "JS"] },
      { nom: "Grace", competences: ["Python", "JS"] },
      { nom: "Margaret", competences: ["CSS"] }
    ]
    expect(aMaitriseCompetence(etudiantes, "JS")).toEqual([
      "Ada",
      "Grace"
    ])
  })

  it("retourne un tableau vide si aucune étudiante ne possède la compétence", () => {
    const etudiantes = [
      { nom: "Ada", competences: ["HTML", "CSS"] },
      { nom: "Grace", competences: ["Python"] }
    ]
    expect(aMaitriseCompetence(etudiantes, "JS")).toEqual([])
  })
})

describe('projetsEnRetard', () => {
  it('retourne uniquement les noms des projets ayant au moins une tâche non terminée', () => {
    const projets = [
      { nom: 'Adapage', taches: [{ titre: 'HTML', terminee: true }, { titre: 'CSS', terminee: false }]},
      { nom: 'AdaQuiz', taches: [{ titre: 'JSON', terminee: true }]}
    ]
    expect(projetsEnRetard(projets)).toEqual(['Adapage'])
  })

  it("n'ajoute pas un projet en double s'il a plusieurs tâches non terminées", () => {
    const projets = [
      { nom: 'Adapehi',
        taches: [{ titre: 'API', terminee: false }, { titre: 'Base de données', terminee: false }]
      }
    ]
    expect(projetsEnRetard(projets)).toEqual(['Adapehi']);
  })

  it('retourne un tableau vide si tous les projets sont terminés', () => {
    const projets = [
      { nom: 'AdaQuiz', taches: [{ titre: 'JSON', terminee: true }]}
    ]
    expect(projetsEnRetard(projets)).toEqual([]);
  })
})

describe("resumePromo", () => {
 it("doit retourner la meilleure, la moins bonne et la moyenne générale", () => {

    const etudiantes = [
      { nom: "Ada", notes: [18, 16, 20] },
      { nom: "Grace", notes: [12, 14, 10] },
      { nom: "Alan", notes: [15, 15, 15] }
    ];

    const resultat = resumePromo(etudiantes);

    expect(resultat).toEqual({
      meilleure: "Ada",
      moinsBonne: "Grace",
      moyenneGenerale: 15
    });

  });


  it("doit fonctionner avec une seule étudiante", () => {

    const etudiantes = [
      { nom: "Ada", notes: [10, 15, 20] }
    ];

    const resultat = resumePromo(etudiantes);

    expect(resultat).toEqual({
      meilleure: "Ada",
      moinsBonne: "Ada",
      moyenneGenerale: 15
    });

  });


  it("doit conserver la première étudiante en cas d'égalité", () => {

    const etudiantes = [
      { nom: "Ada", notes: [15, 15] },
      { nom: "Grace", notes: [15, 15] }
    ];

    const resultat = resumePromo(etudiantes);

    expect(resultat).toEqual({
      meilleure: "Ada",
      moinsBonne: "Ada",
      moyenneGenerale: 15
    });

  });


  it("doit calculer la moyenne des moyennes individuelles", () => {

    const etudiantes = [
      { nom: "Ada", notes: [20] },
      { nom: "Grace", notes: [0, 0, 0] }
    ];

    const resultat = resumePromo(etudiantes);

    expect(resultat).toEqual({
      meilleure: "Ada",
      moinsBonne: "Grace",
      moyenneGenerale: 10
    });

  });


  it("doit refuser une promotion vide", () => {

    expect(() => resumePromo([])).toThrow(
      "La promotion est vide"
    );

  });


  it("doit refuser une étudiante sans note", () => {

    const etudiantes = [
      { nom: "Ada", notes: [] }
    ];

    expect(() => resumePromo(etudiantes)).toThrow(
      "Une étudiante ne possède aucune note"
    );

  });

});