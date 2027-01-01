# Turbo Maths

![Turbo Maths](apercu.jpg)

Un jeu de maths pour les enfants de CP, avec un mode pour les adultes. Ce sont des mini-jeux de quelques secondes qui s’enchaînent : compter, comparer, additionner, lire l’heure, rendre la monnaie. Le côté enfant suit [le programme de maths du CP](#le-programme-de-cp).

**Pour jouer : https://matthieu-lapeyre.github.io/turbo-maths/**

C’est gratuit et ça marche dans le navigateur, sur tablette, téléphone ou ordinateur. Il n’y a pas de compte à créer et pas de publicité.

## Comment jouer

1. Ouvre le lien et choisis **Enfant** ou **Adulte**.
2. Choisis un mode. Pour un enfant qui commence, prends l’Aventure en « Tranquille ».
3. Écoute la consigne et réponds avant que la mèche soit brûlée, en touchant ou en faisant glisser.

Côté enfant, les consignes sont lues à voix haute : mets le son, et pas besoin de savoir lire. Le bouton haut-parleur les répète. Sur un téléphone, tiens-le couché, le jeu est plus grand.

| | | |
|:-:|:-:|:-:|
| ![Un nombre en dizaines et unités, trois ballons à choisir](captures/ballons.jpg) | ![Un monstre qui demande 65 euros](captures/monnaie.jpg) | ![Une horloge à régler sur 12 heures](captures/horloge.jpg) |
| ![Un robot à guider jusqu’à une étoile](captures/robot.jpg) | ![Une fusée à remplir avec 37](captures/fusee.jpg) | ![Une coccinelle dont il faut compter les points](captures/coccinelle.jpg) |

## Le programme de CP

Les jeux enfant sont construits à partir du [programme officiel de mathématiques du cycle 2](https://www.education.gouv.fr/sites/default/files/ensel135_annexe4.pdf), partie CP, en vigueur depuis la rentrée 2025. Ils couvrent ses grands domaines :

| Domaine | Ce qu’on travaille dans le jeu |
|---|---|
| Nombres jusqu’à 100 | compter, grouper par 10, dizaines et unités, comparer, ranger, placer sur une ligne graduée |
| Calcul | compléments à 10, tables d’addition, doubles et moitiés, partage en deux ou trois, additions et soustractions, addition posée |
| Problèmes | chercher un tout ou une partie, partager, calculer en deux étapes |
| Mesures | centimètre et mètre, comparer des masses, payer et rendre la monnaie, lire les heures entières |
| Espace et géométrie | formes, solides, alignements, plan, déplacements sur un quadrillage |
| Données | lire un tableau, lire et construire un diagramme en barres |

L’Aventure et l’Entraînement avancent au rythme de l’année scolaire, qui compte cinq périodes entre les vacances. Un jeu arrive quand la notion a pu être vue en classe, et la taille des nombres suit :

| Période | Chapitres de l’Aventure |
|---|---|
| 1 | Compter jusqu’à 20 · Ajouter, enlever, faire 10 · Premiers doubles et positions |
| 2 | Les dizaines et la monnaie · Comparer · Les doubles et les tables |
| 3 | Les nombres jusqu’à 100 · Longueurs et centimètres · Solides et quadrillage |
| 4 | Calculer jusqu’à 100 · Formes, règle et mètre · Partages, rangs et nombres en lettres |
| 5 | Heure, balance et monnaie · Problèmes, tableaux et robots · Le grand final |

Le programme fixe surtout ce qu’il faut savoir en fin d’année. L’ordre des chapitres s’inspire d’un manuel de CP : chaque classe avance à sa façon, et la vôtre peut voir une notion plus tôt ou plus tard. La Survie, elle, ne suit pas les périodes.

Le jeu entraîne, mais ne remplace pas la classe. Il ne fait pas travailler :

- l’écriture à la main des chiffres et des nombres ;
- la manipulation de vrais objets : soupeser, mesurer une table, tracer à la règle sur du papier ;
- l’explication de sa démarche à l’oral ou à l’écrit ;
- une vraie enquête menée auprès d’autres personnes.

C’est un projet personnel, sans lien avec le ministère de l’Éducation nationale.

## Les modes

### Aventure (enfant)

![La carte de l’Aventure](captures/aventure.jpg)

Quinze chapitres, trois pour chaque période de l’année de CP, de « compter jusqu’à 20 » à « 23 + 59 ». Chaque chapitre a six mini-jeux et un boss. Il faut battre le boss pour ouvrir le chapitre suivant. Quatre épreuves demandent de poser soi-même les signes + − < = > : trois mini-jeux, et le boss « Le voleur de signes ».

On a 3 cœurs par chapitre, et un mini-jeu perdu en coûte un. Il y a trois difficultés :

| | Temps | Erreurs permises par mini-jeu |
|---|---|---|
| Tranquille | large | 2 au plus |
| Normal | un peu plus court | 1 au plus |
| Expert | court | aucune |

Le programme est le même dans les trois : dès le chapitre 2, la plupart des calculs dépassent 10. En Normal et en Expert, les calculs les plus durs reviennent plus souvent. Il y a toujours moins d’essais que de réponses proposées, pour qu’on ne gagne pas en touchant tout.

Après une erreur, le jeu ne donne pas la réponse : l’enfant cherche encore. En Tranquille (et en Facile à l’Entraînement), il reçoit un indice. La réponse et son explication viennent seulement quand le mini-jeu est perdu.

Trois enfants peuvent jouer sur le même appareil, chacun avec sa sauvegarde.

### Entraînement

Une partie courte : 8 ou 10 mini-jeux mélangés, puis un boss, avec 3 cœurs. Côté enfant, on choisit une période de l’année de CP (1 à 5), puis Facile, Moyen ou Difficile : la période fixe ce qu’il faut savoir faire et la taille des nombres, la difficulté règle le temps, les erreurs permises et la part des calculs les plus durs. On y gagne des chapeaux pour le robot.

Chaque période reprend tout ce qui a été vu depuis la rentrée, en plus dur, et y ajoute les notions nouvelles. « Ajouter » demande 13 + 4 en période 1, 8 + 5 en période 2, 47 + 5 en période 3, 45 + 23 en période 4 et 28 + 36 en période 5. La liste complète s’affiche sous la période choisie. Les mini-jeux passent par chaque savoir à tour de rôle, d’une partie à l’autre : aucun n’est oublié. (Table `SAVOIRS`, dans `moteur.js`.)

Pour travailler un jeu précis, passe par « Tous les jeux » sur l’accueil.

### Survie

On joue jusqu’à perdre. Il n’y a aucun cœur au départ, donc le premier mini-jeu perdu arrête la partie. Un boss arrive tous les six jeux : le battre donne un cœur, et le jeu accélère.

Côté enfant, quatre difficultés. Tranquille, Normal et Expert ont le temps et les erreurs de l’Aventure ; les nombres vont jusqu’à 20 au départ, 69 après un boss, 100 après deux. Extrême va jusqu’à 100 dès le premier jeu, très vite et sans erreur permise : les calculs restent simples, et les adultes s’y amusent aussi.

C’est le seul mode avec des points. À la fin, on peut publier son score dans le classement en ligne.

## Le mode adulte

| | | |
|:-:|:-:|:-:|
| ![Un prix à calculer avec 30 % de réduction](captures/adulte-soldes.jpg) | ![Un tas de cubes à compter](captures/adulte-cubes.jpg) | ![Des fruits à couper si le calcul dépasse 100](captures/adulte-ninja.jpg) |

29 autres jeux et 4 boss : calcul mental, pourcentages, logique, géométrie. On y joue en Survie ou en Entraînement, dans quatre difficultés. Le rythme est le même dans les quatre : ce sont les calculs et le nombre d’erreurs permises qui changent. Une cinquième, **Ultra hardcore**, reprend les calculs et la vitesse de Hardcore mais quand la réponse est un nombre, rien n’est proposé : il faut la taper. Les jeux où l'on choisit y ont plus de propositions, ou deux réponses à trouver, pour ne pas se gagner au hasard. Une sixième, **Cauchemar**, garde tout d'Ultra hardcore et ajoute dans chaque jeu quelque chose à retenir : l'énoncé disparaît, les cartes se retournent, ou la question n'arrive qu'à la fin. Après chaque jeu perdu, un panneau explique la bonne réponse. Les résultats sont séparés de ceux de l’enfant.

## Pour les parents

Le bouton « Parents », sur l’accueil, montre ce qui est réussi et les erreurs les plus fréquentes. On peut aussi y couper le chrono, la musique ou certains thèmes. La Survie garde toujours le chrono et tous les thèmes.

Les progrès sont gardés dans le navigateur de l’appareil. Si on change d’appareil ou qu’on efface les données du navigateur, on repart de zéro.

## Faire tourner le code chez soi

Il n’y a rien à compiler. Un petit serveur local suffit :

```
python3 -m http.server
```

puis ouvrir http://localhost:8000.

## Données

Le classement en ligne est facultatif et rien ne part tout seul. À la fin d’une partie de Survie, le joueur peut appuyer sur « Publier » : le pseudo saisi, le joueur (enfant ou adulte), le niveau, le score et un numéro de partie tiré au hasard vont alors dans une base Supabase que tout le monde peut lire. Ce numéro évite qu’une même partie compte deux fois. Le nom d’une sauvegarde d’Aventure n’est jamais envoyé. Mieux vaut donc un surnom qu’un vrai nom. La clé présente dans `moteur.js` est une clé publique, prévue pour être visible.

Une base Supabase gratuite se met en pause après une semaine presque sans activité. La tâche `.github/workflows/base-en-vie.yml` lit donc le classement quatre fois par jour. Elle n’écrit rien.

## Crédits

Voix de synthèse : [Piper](https://github.com/rhasspy/piper), voix française SIWIS (corpus SIWIS, licence CC BY 4.0), à l’intonation retouchée. Polices : Fredoka et Lilita One, par Google Fonts.
