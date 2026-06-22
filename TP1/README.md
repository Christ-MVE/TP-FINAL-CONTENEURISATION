# 🐳 TP1 — Réparation et optimisation d’une image Docker

Projet réalisé dans le cadre du module **Conteneurisation / DevOps — Bachelor Développement 2025–2026**

Auteur : **Christ MVE**

---

## 📌 Objectif

Le but de ce TP était de reprendre une application Node.js déjà existante et corriger son conteneur Docker afin de respecter de meilleures pratiques de déploiement.

Le code applicatif n’a pas été modifié dans sa logique.

Travail effectué :

* Analyse du Dockerfile initial
* Identification des problèmes de sécurité et de performance
* Réécriture du Dockerfile
* Réduction de la taille de l’image
* Mise en place du cache Docker
* Suppression des secrets
* Exécution avec utilisateur non-root
* Ajout du fichier `.dockerignore`

---

## 🧱 Stack

* Docker
* Docker Desktop
* Node.js
* Alpine Linux

---

## 📂 Structure

```txt
TP1/
├── Dockerfile
├── .dockerignore
├── index.js
├── package.json
└── README.md
```

---

## 🚀 Lancement

Build :

```bash
docker build -t tp1 .
```

Run :

```bash
docker run --rm -p 3000:3000 tp1
```

Ouvrir :

```txt
http://localhost:3000
```

---

## ✅ Vérifications réalisées

Vérifier utilisateur :

```bash
docker run --rm tp1 whoami
```

Attendu :

```txt
node
```

Vérifier taille :

```bash
docker images tp1
```

Vérifier secrets :

```bash
docker inspect tp1
```

---

## 🎯 Résultat

✔ Image optimisée
✔ Cache Docker exploité
✔ Secrets supprimés
✔ Exécution sécurisée
✔ Application accessible sur le port 3000

---

## 👨‍💻 Auteur

**Christ MVE**

GitHub :

https://github.com/Christ-MVE/TP-FINAL-CONTENEURISATION.git
