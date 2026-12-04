import { fullName, filtrerParAge, trierParNom, grouperParVille, statistiques, prixTotal, plusCher } from "./05-objets.js"

// Les fonctions retournent des objets et des tableaux d'objets.
// Utilise .toBe() pour une string, .toEqual() pour un objet ou un tableau.
// Plus d'indications sur les cas — choisis toi-même ce qui est pertinent à tester.

describe("fullName", () => {
    it("retourne le prénom et le nom séparés par un espace", () => {
        expect(fullName({ prenom: "Nikola", nom: "Sirkis" })).toBe("Nikola Sirkis")
    })

    it("fonctionne avec un nom composé", () => {
        expect(fullName({ prenom: "oLi", nom: "dE SaT" })).toBe("oLi dE SaT")
    })

    it("retourne une chaîne vide si prénom et nom sont vides", () => {
        expect(fullName({ prenom: "", nom: "" })).toBe(" ")
    })
})

describe("filtrerParAge", () => {
    it("retourne uniquement les personnes ayant l'âge minimum requis", () => {
        const personnes = [
            { nom: "Ada", age: 28 },
            { nom: "Alan", age: 17 }
        ]
        expect(filtrerParAge(personnes, 18)).toEqual([
            { nom: "Ada", age: 28 }
        ])
    })

     it("conserve les personnes ayant exactement l'âge minimum", () => {
        const personnes = [
            { nom: "Ada", age: 18 },
            { nom: "Alan", age: 17 }
        ]
        expect(filtrerParAge(personnes, 18)).toEqual([
            { nom: "Ada", age: 18 }
        ])
    })

    it("retourne un tableau vide si personne ne respecte la condition", () => {
        const personnes = [
            { nom: "Ada", age: 15 },
            { nom: "Alan", age: 17 }
        ]
        expect(filtrerParAge(personnes, 18)).toEqual([])
    })

    it("retourne toutes les personnes si elles respectent la condition", () => {
        const personnes = [
            { nom: "Ada", age: 28 },
            { nom: "Alan", age: 25 }
        ]
        expect(filtrerParAge(personnes, 18)).toEqual(personnes)
    })

    it("retourne un tableau vide si le tableau est vide", () => {
        expect(filtrerParAge([], 18)).toEqual([])
    })
})

describe("trierParNom", () => {
    it("trie les personnes par ordre alphabétique", () => {
        const personnes = [
            { nom: "Turing" },
            { nom: "Lovelace" },
            { nom: "Hopper" }
        ]
        expect(trierParNom(personnes)).toEqual([
            { nom: "Hopper" },
            { nom: "Lovelace" },
            { nom: "Turing" }
        ])
    })

    it("retourne un tableau vide si le tableau est vide", () => {
        expect(trierParNom([])).toEqual([])
    })
    // préserver la donnée d'origine
    it("ne modifie pas le tableau original", () => {
        const personnes = [
            { nom: "Turing" },
            { nom: "Hopper" }
        ]
        const copieOriginale = [...personnes];

        trierParNom(personnes);
        expect(personnes).toEqual(copieOriginale);
    })
})

// [FACULTATIF]
describe("grouperParVille", () => {
    it("regroupe plusieurs personnes par ville", () => {
        expect(grouperParVille([
            { nom: "Ada", ville: "Paris" },
            { nom: "Alan", ville: "Lyon" },
            { nom: "Grace", ville: "Paris" }
        ])).toEqual({
            Paris: ["Ada", "Grace"],
            Lyon: ["Alan"]
        })
    })

    it("gère une seule personne", () => {
        expect(grouperParVille([
            { nom: "Ada", ville: "Paris" }
        ])).toEqual({
            Paris: ["Ada"]
        })
    })

    it("gère plusieurs personnes dans la même ville", () => {
        expect(grouperParVille([
            { nom: "Ada", ville: "Paris" },
            { nom: "Grace", ville: "Paris" }
        ])).toEqual({
            Paris: ["Ada", "Grace"]
        })
    })

    it("retourne un objet vide si le tableau est vide", () => {
        expect(grouperParVille([])).toEqual({})
    })
})


// [FACULTATIF]
describe("statistiques", () => {
    it("calcule correctement la moyenne, le maximum et le minimum", () => {
        expect(statistiques([
            { nom: "Ada", note: 18 },
            { nom: "Alan", note: 12 }
        ])).toEqual({
            moyenne: 15,
            max: 18,
            min: 12
        })
    })

    it("gère plusieurs notes", () => {
        expect(statistiques([
            { nom: "Ada", note: 18 },
            { nom: "Alan", note: 12 },
            { nom: "Grace", note: 16 },
            { nom: "Linus", note: 14 }
        ])).toEqual({
            moyenne: 15,
            max: 18,
            min: 12
        })
    })

    it("gère une seule note", () => {
        expect(statistiques([
            { nom: "Ada", note: 16 }
        ])).toEqual({
            moyenne: 16,
            max: 16,
            min: 16
        })
    })

    it("gère un tableau vide", () => {
        expect(statistiques([])).toEqual({
            moyenne: 0,
            max: 0,
            min: 0
        })
    })
})

// [FACULTATIF]
describe("prixTotal", () => {
  it("additionne les prix de plusieurs cadeaux", () => {
    const cadeaux = [
      { nom: "livre", prix: 15 },
      { nom: "jeu", prix: 40 }
    ]
    expect(prixTotal(cadeaux)).toBe(55)
  })

  it("retourne le prix du cadeau lorsqu'il n'y en a qu'un", () => {
    const cadeaux = [
      { nom: "livre", prix: 15 }
    ]
    expect(prixTotal(cadeaux)).toBe(15);
  })

  it("retourne 0 lorsque le tableau est vide", () => {
    const cadeaux = []
    expect(prixTotal(cadeaux)).toBe(0);
  })
})

// [FACULTATIF]
describe("plusCher", () => {
  it("retourne le nom du cadeau le plus cher", () => {
    const cadeaux = [
      { nom: "livre", prix: 15 },
      { nom: "jeu", prix: 40 },
      { nom: "puzzle", prix: 25 }
    ]
    expect(plusCher(cadeaux)).toBe("jeu")
  })

  it("retourne le nom lorsqu'il n'y a qu'un seul cadeau", () => {
    const cadeaux = [
      { nom: "livre", prix: 15 }
    ]
    expect(plusCher(cadeaux)).toBe("livre")
  })
})
