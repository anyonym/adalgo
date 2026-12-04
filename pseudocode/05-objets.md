# Pseudocode chapitre 05-objets

## Exo 1

```text
Algorithme pour retourner un nom complet à partir d'un {OBJET}

Variables
personne : {OBJET}
resultat : STR

INIT
    LIRE personne
START
    DEBUT FUNCTION fullName (personne)
        resultat <- personne.prenom + " " + personne.nom
        RETURN resultat
    FIN FUNCTION
FIN
```

## Exo 2

```text
Algorithme pour retourner des noms complets correspondant à un critère d'âge minimum

Variables
personnes : [{OBJETS}]
ageMin : NUMBER


INIT
    LIRE personnes
START
    DEBUT FUNCTION filtrerParAge (personnes, ageMin)
        RETURN personnes FILTRE par [personne] dont AGE personne >= ageMin 
    FIN FUNCTION
FIN
```

## Exo 3

```text
Algorithme pour retourner un tableau d'objets trié par ordre alphabétique

Variables
personnes : [{OBJETS}]
resultat : []


INIT
    LIRE personnes
START
    DEBUT FUNCTION trierParNom (personnes)
        resultat <- COPIE de personnes

        TRIER resultat PAR ORDRE ALPHABÉTIQUE
            EN COMPARANT personne.nom
            
        RETURN resultat
    FIN FUNCTION
FIN
```

## Exo 4

```text
Algorithme pour retourner un tableau de personnes regroupées par ville correspondante

Variables
resultat : [{OBJET}]
ville : STR
nom : STR
i : NUMBER

INIT
    LIRE personnes
START
    DEBUT FUNCTION grouperParVille (personnes)
        resultat ← {}
        POUR i DE 0 A taille(personnes) - 1 par pas de 1 FAIRE
            ville ← personnes[i].ville
            nom ← personnes[i].nom

            SI resultat[ville] = INDEFINI ALORS
                resultat[ville] ← []
            FIN SI

            AJOUTER nom à resultat[ville]
        FIN POUR
        RETURN resultat
    FIN
```

## Exo 5

```text
Algorithme pour retourner la moyenne, la note la plus haute et la note la plus basse depuis un tableau de notes

Variables
somme : NUMBER
moyenne : NUMBER
max : NUMBER
min : NUMBER
note : NUMBER
i : NUMBER

INIT
    LIRE notes
START
    DEBUT FUNCTION statistiques (notes)
        SI taille(notes) = 0 ALORS
            RETURN { moyenne: 0, max: 0, min: 0 }
        FIN SI

        somme ← 0
        max ← notes[0].note
        min ← notes[0].note

        POUR i DE 0 A taille(notes) - 1 par pas de 1 FAIRE
            note ← notes[i].note
            somme ← somme + note

            SI note > max ALORS
                max ← note
            FIN SI

            SI note < min ALORS
                min ← note
            FIN SI
        FIN POUR

        moyenne ← somme / taille(notes)

        RETURN { moyenne: moyenne, max: max, min: min }    
    FIN FUNCTION
FIN
```

## Exo 6

```text
Algorithme pour calculer un total de prix depuis un tableau d'objets

Variables
cadeaux : [{OBJET}]
cadeau : STR
prix : NUMBER
total : NUMBER

INIT
    LIRE cadeaux
START
    DEBUT FUNCTION prixTotal (cadeau)
        total <- 0
        POUR CHAQUE cadeau dans cadeaux FAIRE
            AJOUTER le prix du cadeau à total
        FIN POUR
        RETURN total
    FIN FUNCTION
FIN
```

## Exo 7

```text
Algorithme pour recherche et identifier le cadeau le plus cher

Variables
cadeaux : [{OBJET}]
cadeau : STR
prix : NUMBER

INIT
    LIRE cadeaux
START
    DEBUT FUNCTION plusCher (cadeau)
        cadeauPlusCher <- cadeau[0]
        POUR CHAQUE cadeau dans cadeaux FAIRE
            SI cadeau.prix > cadeauPlusCher.prix ALORS
                cadeauplusCher <- cadeau
            FIN SI
        FIN POUR
        RETURN cadeauPlusCher.nom      
    FIN FUNCTION
FIN
```