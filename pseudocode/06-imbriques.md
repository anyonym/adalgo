# Pseudocode chapitre 06-imbriques

## Exo 1

```text
Algorithme pour retourner un tableau contenant les prénoms extraits d'un autre tableau d'objets

Variables
personnes : [{OBJET}]
personne : {OBJET}
prenom : STR 
resultat : [{OBJET}]

INIT
    LIRE personnes
START
    DEBUT FUNCTION tousLesPrenoms (personnes)
        resultats <- []
        POUR CHAQUE personne dans personnes
            POUR CHAQUE prenom dans personnes.prenoms
                AJOUTER prenom à resultat
            FIN POUR
        FIN POUR
        RETURN resultat
    FIN FUNCTION
FIN
```

## Exo 2
```text
Algorithme pour retourner un tableau contenant le nom et le total des notes extrait d'un autre tableau d'objets

Variables
etudiantes : [{OBJET}]
etudiante : {OBJET}
resultat : [{OBJET}]
note : NUMBER
total : NUMBER

INIT
    LIRE etudiantes
START
    DEBUT FUNCTION totalPoints (etudiantes)
        resultat <- []
        POUR CHAQUE etudiante dans etudiantes
            total <- 0
            POUR CHAQUE note dans etudiante.notes
                AJOUTER note à total
            FIN POUR
            CREER {OJBET} contenant 
                nom = etudiante.nom
                total = total
            AJOUTER {OBJET} à resultat
        FIN POUR
        RETURN resultat
    FIN FUNCTION
FIN
```

## Exo 3
```text
Algorithme pour retourner un tableau d'objets contenant les noms d'étuidantes correspondant aux compétences demandées

Variables
etudiantes : [{OBJET}]
etudiante {OBJET}
competence : STR
resultat : [STR]
competenceActuelle : STR
trouvee : BOOLEEN

INIT
    LIRE eudiantes
    LIRE competence
START
    DEBUT FUNCTION aMaitriseCompetence (etudiantes)
        resultat <- []
        POUR CHAQUE etudiante dans etudiantes
            trouvee <- false
            POUR CHAQUE competenceActuelle dans etudiante.competences
                SI competenceActuelle = competence ALORS
                    trouvee <- true
                FIN SI
            FIN POUR
            SI trouvee = true ALORS
                AJOUTER etudiante.nom à resultat
            FIN SI
        FIN POUR
        RETURN resultat
    FIN FUNCTION
FIN
```

## Exo 4
```text
Algorithme pour 

Variables


INIT
    LIRE 
START
    DEBUT FUNCTION ... (...)
        
    FIN FUNCTION
FIN
```
