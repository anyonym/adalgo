# Pseudocode chapitre 06-imbriques

## Exo 1
```text
Algorithme de recherche linéaire pour retourner l'indice de la valeur recherchée dans un tableau, ou -1 si absente

Variables
tableau : []
valeur : NUMBER
i : NUMBER

INIT
    LIRE tableau
    LIRE valeur
START
    DEBUT FUNCTION rechercheLineaire (tableau, valeur)
    POUR i de 0 à tableau.length par pas de 1 FAIRE
        SI tableau[i] = valeur ALORS
            RETURN i
        FIN SI
    FIN POUR
    RETURN -1
FIN
```

## Exo 2
```text
Algorithme de recherche dichotomique pour retourner l'indice de la valeur recherchée dans un tableau trié, ou -1 si absente

Variables
tableau : []
valeur : NUMBER
i : NUMBER

INIT
    LIRE tableau
    LIRE valeur
START
    DEBUT FUNCTION rechercheDict (tableau, valeur)
    gauche = 0
    droite = tableau.length -1

    TANT QUE gauche <= droite FAIRE
        milieu = (gauche + droite / 2)
        SI tableau[milieu] = valeur ALORS
            RETURN milieu
        FIN SI
        SI tableau milieu < valeur ALORS
            gauche = milieu + 1
        FIN SI
        SINON droite = milieu -1
    FIN TANT QUE 
    RETURN -1
FIN
```

## Exo 3
```text
Algorithme de tri à bulles pour retourner un nouveau tableau trié sans modifier les données d'origine

Variables
tableau : []
i : NUMBER
j : NUMBER

INIT
    LIRE tableau
START
    DEBUT FUNCTION triBulles (tableau)
    result = [copie tableau]
    POUR ide 0 à result.length par pas de 1 FAIRE 
        POUR j de 0 à result.length -1 par pas de 1 FAIRE
            SI result[j] > result[j+1]
                temp = result[j]
                result[j] = result[j+1]
                result[j+1] = temp
            FIN SI
        FIN POUR
    FIN POUR
    RETURN result
FIN
```

## Exo 4
```text
Algorithme pour

Variables


INIT
    LIRE
START
 
FIN
```

## Exo 5
```text
Algorithme pour

Variables


INIT
    LIRE
START
 
FIN
```

## Exo 6
```text
Algorithme pour

Variables


INIT
    LIRE
START
 
FIN
```