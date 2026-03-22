# Warsteroïds : La Menace Dinosaure

## Présentation

**WARSTEROIDES** est un jeu multijoueur en ligne de type **Shoot 'em up
spatial** développé dans le cadre d'une SAÉ à l'Université de Lille.

Les joueurs contrôlent un vaisseau spatial et doivent survivre le plus
longtemps possible dans un espace rempli d'ennemis, d'astéroïdes et de
projectiles.
Le but est de **détruire un maximum d'ennemis tout en évitant les
collisions** afin d'obtenir le meilleur score.

Le jeu propose : - un mode **solo ou coopératif** - des **bonus** - un
**classement des meilleurs scores** - une interface inspirée des jeux
d'arcade rétro.

---
# Sommaire

-   [Fonctionnalités](#fonctionnalités)
-   [Structure du projet](#structure-du-projet)
-   [Stack technique](#stack-technique)
-   [Installation](#installation)
-   [Gameplay](#gameplay)
-   [Diagrammes client / serveur](#communication-client--serveur)
-   [Difficultés rencontrées](#difficultés-rencontrées)
-   [Améliorations possibles](#améliorations-possibles)
-   [Équipe](#équipe)

---

# Fonctionnalités

## Page d'accueil

La page d'accueil permet au joueur : 
- de **choisir un pseudo** 
- de **sélectionner une difficulté** 
- de **rejoindre une partie existante** 
- ou **de démarrer une nouvelle partie**

---
## Gameplay

Le jeu se déroule sur un **plateau 2D** représenté via une balise
**Canvas**.

Le joueur contrôle un **dinosaure** qui peut : 
- se déplacer 
- tirer sur les ennemis 
- récupérer des bonus 
- jouer avec d'autres joueurs

---

### Ennemis

Les ennemis apparaissent progressivement et deviennent plus difficiles: 
- apparition plus fréquente 
- vitesse plus élevée 

---

### Bonus

Différents bonus peuvent apparaître : 
- ❤️ vie supplémentaire

---

## Écran "Rejouer"

Lorsque le joueur perd toutes ses vies :

L'écran affiche : 
-  le **temps de survie** 
-  le **nombre d'ennemis détruits** 
-  le **score final**

Un bouton permet de **recommencer une partie**.

---

## Tableau des scores

Un classement affiche les **10 meilleurs scores**.

  Pseudo    Score   Date
  --------- ------- ------------
  Player1   1200    2026-03-10
  Player2   950     2026-03-09


---
# Structure du projet


---
# Stack technique

Frontend : - HTML5 - CSS3 - JavaScript - Canvas API

Backend : - Node.js - Socket.io

Outils : - Git / GitLab - Tests unitaires

---

# Installation

Suivez ces étapes pour récupérer le projet et le lancer en local :

```bash
# cloner le dépôt
git clone <url-du-repo>
cd jsae

# installer les dépendances
npm install

# Ouvrez deux terminaux
# démarrer le serveur de développement
npm run server

# démarrer la vue client
npm run client:start
```

Le serveur écoute sur `http://localhost:8000`. Ouvrez cette adresse dans votre navigateur pour jouer.

---

# Gameplay

Objectif : 
- survivre le plus longtemps possible 
- détruire des ennemis
- obtenir le meilleur score

Calcul du score :

    Score = ennemis détruits × gains de chaque énemie + temps de survie

---

# Communication Client / Serveur

Le jeu utilise **Socket.io** pour synchroniser les joueurs en temps
réel.

Flux simplifié :

    Client → Server : connexion joueur
    Server → Clients : liste des joueurs
    Client → Server : déplacement
    Server → Clients : mise à jour position
    Client → Server : tir
    Server → Clients : apparition projectile

---

# Difficultés rencontrées

---

# Améliorations possibles

---

## Équipe

- **Hugo Straseele** – Etudiant développeur
- **Valentino Paganin** – Etudiant développeur
- **Eva Chen** – Etudiante développeuse

---

_Réalisé par l'équipe Les Papas Pingouin_ — Université de Lille, semestre 4 JSAE.
