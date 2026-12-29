# Turbo Maths

Un jeu de maths tactile pour les enfants de CP : plus de 100 mini-jeux très courts qui s’enchaînent contre la montre, présentés par un robot jaune. Il suit le programme de maths du CP, et un joueur « Adulte » propose du calcul mental plus costaud.

- **Aventure** : douze chapitres, chacun avec son boss, en trois difficultés, avec trois sauvegardes.
- **Entraînement** : tous les jeux d’un niveau, avec des étoiles à gagner.
- **Survie** : une partie sans fin, le seul mode à points, avec un record par niveau et un classement en ligne facultatif. Le chrono et tous les jeux y sont toujours actifs, pour que chacun ait les mêmes règles.

Toutes les consignes sont dites à voix haute : on peut jouer sans savoir lire.

## Lancer le jeu chez soi

Il n’y a rien à installer ni à compiler. Les voix se chargent par le réseau, il faut donc un petit serveur local :

```
python3 -m http.server
```

puis ouvrir http://localhost:8000.

## Données

Les progrès et les records restent dans le navigateur de l’appareil.

Le classement en ligne est facultatif et rien ne part tout seul. À la fin d’une partie de Survie, le joueur peut appuyer sur « Publier » : le pseudo saisi, le joueur (enfant ou adulte), le niveau et le score vont alors dans une base Supabase que tout le monde peut lire. Le nom d’une sauvegarde d’Aventure n’est jamais envoyé. Mieux vaut donc un surnom qu’un vrai nom. La clé présente dans `moteur.js` est une clé publique, prévue pour être visible.

Une base Supabase gratuite se met en pause après une semaine presque sans activité. La tâche `.github/workflows/base-en-vie.yml` lit donc le classement quatre fois par jour. Elle n’écrit rien.

## Crédits

Voix de synthèse : [Piper](https://github.com/rhasspy/piper), voix française SIWIS (corpus SIWIS, licence CC BY 4.0), à l’intonation retouchée. Polices : Fredoka et Lilita One, par Google Fonts.
