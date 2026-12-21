import { rechercheLineaire, rechercheDict, triBulles, rechercheNative, triNatif, myIncludes, myIndexOf, myStartsWith } from "./07-tri-recherche.js"

// Fichier de test vide — tu écris tout.
// Pour chaque fonction, pense à tester :
// - le cas normal
// - la valeur absente / tableau vide
// - les cas limites (premier élément, dernier élément, un seul élément)

describe("rechercheLineaire", () => {
it("doit retourner l'indice de la valeur recherchée", () => {
    expect(rechercheLineaire([10, 20, 30, 40], 30)).toBe(2)
  })

  it("doit retourner -1 si la valeur est absente", () => {
    expect(rechercheLineaire([10, 20, 30], 50)).toBe(-1)
  })

  it("doit retourner -1 si le tableau est vide", () => {
    expect(rechercheLineaire([], 10)).toBe(-1)
  })

  it("doit trouver le premier élément", () => {
    expect(rechercheLineaire([10, 20, 30], 10)).toBe(0)
  })

  it("doit trouver le dernier élément", () => {
    expect(rechercheLineaire([10, 20, 30], 30)).toBe(2)
  })

  it("doit fonctionner avec un seul élément", () => {
    expect(rechercheLineaire([10], 10)).toBe(0)
  })

  it("doit retourner -1 si la valeur est différente de l'unique élément", () => {
    expect(rechercheLineaire([10], 20)).toBe(-1)
  })
})

describe("rechercheDict", () => {
it("doit retourner l'indice de la valeur recherchée", () => {
    expect(rechercheDict([10, 20, 30, 40, 50], 30)).toBe(2)
  })

  it("doit retourner -1 si la valeur est absente", () => {
    expect(rechercheDict([10, 20, 30, 40], 25)).toBe(-1)
  })

  it("doit retourner -1 si le tableau est vide", () => {
    expect(rechercheDict([], 10)).toBe(-1)
  })

  it("doit trouver le premier élément", () => {
    expect(rechercheDict([10, 20, 30, 40], 10)).toBe(0)
  })

  it("doit trouver le dernier élément", () => {
    expect(rechercheDict([10, 20, 30, 40], 40)).toBe(3)
  })

  it("doit fonctionner avec un seul élément", () => {
    expect(rechercheDict([10], 10)).toBe(0)
  })

  it("doit retourner -1 si la valeur est différente de l'unique élément", () => {
    expect(rechercheDict([10], 20)).toBe(-1)
  })
})


describe("triBulles", () => {
  it("doit trier un tableau dans l'ordre croissant", () => {
    expect(triBulles([5, 2, 8, 1, 3])).toEqual([1, 2, 3, 5, 8])
  })

  it("doit retourner un tableau vide si le tableau est vide", () => {
    expect(triBulles([])).toEqual([])
  })

  it("doit conserver un tableau contenant un seul élément", () => {
    expect(triBulles([10])).toEqual([10])
  })

  it("doit conserver un tableau déjà trié", () => {
    expect(triBulles([1, 2, 3, 4])).toEqual([1, 2, 3, 4])
  })

  it("doit trier un tableau dans l'ordre décroissant", () => {
    expect(triBulles([5, 4, 3, 2, 1])).toEqual([1, 2, 3, 4, 5])
  })

  it("doit gérer les valeurs identiques", () => {
    expect(triBulles([3, 1, 3, 2, 1])).toEqual([1, 1, 2, 3, 3])
  })

  it("ne doit pas modifier le tableau original", () => {
    const tableau = [5, 2, 8, 1, 3];

    triBulles(tableau);

    expect(tableau).toEqual([5, 2, 8, 1, 3])
  })

  it("doit retourner un nouveau tableau", () => {
    const tableau = [3, 1, 2];

    const resultat = triBulles(tableau);

    expect(resultat).not.toBe(tableau)
  })
})

describe("rechercheNative", () => {
  it.todo("à compléter")
})

describe("triNatif", () => {
  it.todo("à compléter")
})

describe("myIncludes", () => {
  it.todo("à compléter")
})

describe("myIndexOf", () => {
  it.todo("à compléter")
})

describe("myStartsWith", () => {
  it.todo("à compléter")
})
