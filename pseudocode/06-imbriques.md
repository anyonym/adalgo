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
etudiante : {OBJET}
competence : STR
resultat : [STR]
competenceActuelle : STR
trouvee : BOOLEEN

INIT
    LIRE etudiantes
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
Algorithme pour retourner les noms des projets qui présentent une tâche non terminée

Variables
projets : [{OBJET}] 
taches : {OBJET}
terminee : BOOLEEN
nom : STR

INIT
    LIRE projets
    LIRE taches
START
    DEBUT FUNCTION projetsEnRetard (projets)
        enRetard ← []

        POUR CHAQUE projet DANS projets FAIRE
            POUR CHAQUE tache DANS projet.taches FAIRE
                SI tache.terminee = false ALORS
                    AJOUTER projet.nom à enRetard
                FIN SI
            FIN POUR
        FIN POUR
        RETOURNER enRetard
    FIN FUNCTION
FIN
```

## Exo 5
```text
Algorithme pour retourner le rang de classement des étudiantes d'une promotion, du meilleur au plus faible niveau, déterminé selon leur moyenne des notes

Variables
etudiantes : [{OBJET}]
etudiante : {OBJET}
notes : NUMBER
nom : STR

INIT
    LIRE etudiantes
    LIRE notes
START
    DEBUT FUNCTION resumePromo (etudiantes)
      
    SI etudiantes = [] 
        RETURN "La promotion est vide"
    FIN SI

    meilleure = etudiantes[0]
    moinsBonne = etudiantes[0]

    sommeDesMoyennes = 0

    moyenneMax = -Infini
    moyenneMin = Infini

    POUR CHAQUE etudiante dans etudiantes FAIRE

        sommeNotes = 0

        POUR CHAQUE note dans etudiante.notes
            sommeNotes = sommeNotes + note
        FIN POUR

        moyenneEtudiante = sommeNotes / nombre de notes

        sommeDesMoyennes = sommeDesMoyennes + moyenneEtudiante

        SI moyenneEtudiante > moyenneMax
            moyenneMax = moyenneEtudiante
            meilleure = nom de l'étudiante
        FIN SI

        SI moyenneEtudiante < moyenneMin
            moyenneMin = moyenneEtudiante
            moinsBonne = nom de l'étudiante
        FIN SI

    FIN POUR

    moyenneGenerale = sommeDesMoyennes / nombre d'étudiantes

    RETOURNER {
        meilleure,
        moinsBonne,
        moyenneGenerale
    }
    FIN FUNCTION
FIN
```