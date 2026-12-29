# Turbo Maths

Un jeu de maths tactile pour les enfants de CP : plus de 80 mini-jeux très courts qui s’enchaînent contre la montre, présentés par un robot jaune. Il suit le programme de maths du CP, et un joueur « Adulte » propose du calcul mental plus costaud.

- **Aventure** : douze chapitres, chacun avec son boss, en trois difficultés.
- **Entraînement** : tous les jeux d’un niveau, avec des étoiles à gagner.
- **Survie** : le seul mode à points, avec un record par niveau.

Toutes les consignes sont dites à voix haute : on peut jouer sans savoir lire.

## Lancer le jeu chez soi

Il n’y a rien à installer ni à compiler. Les voix se chargent par le réseau, il faut donc un petit serveur local :

```
python3 -m http.server
```

puis ouvrir http://localhost:8000.

## Données

Les progrès et les records restent dans le navigateur de l’appareil. Rien n’est envoyé.

## Crédits

Voix de synthèse : [Piper](https://github.com/rhasspy/piper), voix française SIWIS (corpus SIWIS, licence CC BY 4.0), à l’intonation retouchée. Polices : Fredoka et Lilita One, par Google Fonts.
