<p align="center"><a href="https://matthieu-lapeyre.github.io/turbo-maths/"><img src="apercu.jpg" alt="Turbo Maths : plus de 100 mini-jeux de maths" width="760"></a></p>

<h1 align="center">Turbo Maths</h1>

<p align="center"><b>Des maths à toute vitesse, avec un robot jaune, des monstres et une mèche qui brûle.</b></p>

<h3 align="center"><a href="https://matthieu-lapeyre.github.io/turbo-maths/">▶ Jouer maintenant</a></h3>

<p align="center">Gratuit, sans compte, sans publicité, rien à installer.<br>Sur tablette, téléphone ou ordinateur.</p>

Crève le bon ballon. Nourris le monstre. Remplis la fusée avant qu’elle décolle. Chaque épreuve dure quelques secondes, puis une autre arrive, complètement différente. On révise sans avoir le temps de s’ennuyer.

Turbo Maths a deux joueurs : **Enfant**, qui suit le programme de maths du CP, et **Adulte**, pour ceux qui pensent encore savoir leurs tables.

## Pour les enfants

| | | |
|:-:|:-:|:-:|
| ![Compter des dizaines et des unités, puis crever le bon ballon](captures/ballons.jpg) | ![Donner 65 euros au monstre avec des billets et des pièces](captures/monnaie.jpg) | ![Tourner les aiguilles pour mettre midi](captures/horloge.jpg) |
| **Crève le bon ballon** | **Paie le monstre** | **Mets l’horloge à l’heure** |
| ![Guider le petit robot jusqu’à l’étoile](captures/robot.jpg) | ![Remplir la fusée avec 37](captures/fusee.jpg) | ![Compter les points de la coccinelle](captures/coccinelle.jpg) |
| **Guide le robot** | **Remplis la fusée** | **Compte les points** |

Nombres jusqu’à 100, additions et soustractions, formes, longueurs, monnaie, heure, petits problèmes : plus de 80 jeux couvrent l’année.

**Pas besoin de savoir lire.** Toutes les consignes sont dites à voix haute.

## Trois façons de jouer

| Aventure | Survie | Entraînement |
|:-:|:-:|:-:|
| ![La carte de l’aventure et ses douze chapitres](captures/aventure.jpg) | ![Une pluie de météorites à arrêter en calculant](captures/survie.jpg) | ![La liste des jeux et leurs étoiles](captures/entrainement.jpg) |
| Douze chapitres, un boss au bout de chacun, trois difficultés. Trois sauvegardes, pour que chacun garde la sienne. | Une partie sans fin, de plus en plus rapide. Jusqu’où iras-tu ? Le classement en ligne est là pour les plus fiers. | Tous les jeux d’un niveau, à son rythme, avec des étoiles et des chapeaux à gagner pour le robot. |

## Et pour les adultes

| | | |
|:-:|:-:|:-:|
| ![Calculer un prix soldé](captures/adulte-soldes.jpg) | ![Compter les cubes d’un tas, cachés compris](captures/adulte-cubes.jpg) | ![Couper les fruits dont le calcul dépasse 100](captures/adulte-ninja.jpg) |
| **Moins 30 %, ça fait combien ?** | **Combien de cubes ?** | **Coupe ce qui dépasse 100** |

Une trentaine de jeux de calcul mental, de logique et de coup d’œil, du niveau Facile au niveau Hardcore. Avec des boss qui deviennent plus coriaces à chaque victoire. Parfait pour défier tes amis.

## Pour les parents

- **Aucun compte, aucune publicité.** Les progrès restent dans le navigateur de l’appareil.
- **Rien n’est publié tout seul.** Un score n’apparaît dans le classement que si le joueur appuie sur « Publier », sous le surnom de son choix.
- **Une page Parents** montre les progrès et permet de régler le jeu.

<h3 align="center"><a href="https://matthieu-lapeyre.github.io/turbo-maths/">▶ Lancer Turbo Maths</a></h3>

---

## Côté technique

### Lancer le jeu chez soi

Il n’y a rien à installer ni à compiler. Les voix se chargent par le réseau, il faut donc un petit serveur local :

```
python3 -m http.server
```

puis ouvrir http://localhost:8000.

### Données

Les progrès et les records restent dans le navigateur de l’appareil.

Le classement en ligne est facultatif et rien ne part tout seul. À la fin d’une partie de Survie, le joueur peut appuyer sur « Publier » : le pseudo saisi, le joueur (enfant ou adulte), le niveau et le score vont alors dans une base Supabase que tout le monde peut lire. Le nom d’une sauvegarde d’Aventure n’est jamais envoyé. Mieux vaut donc un surnom qu’un vrai nom. La clé présente dans `moteur.js` est une clé publique, prévue pour être visible.

Une base Supabase gratuite se met en pause après une semaine presque sans activité. La tâche `.github/workflows/base-en-vie.yml` lit donc le classement quatre fois par jour. Elle n’écrit rien.

### Crédits

Voix de synthèse : [Piper](https://github.com/rhasspy/piper), voix française SIWIS (corpus SIWIS, licence CC BY 4.0), à l’intonation retouchée. Polices : Fredoka et Lilita One, par Google Fonts.
