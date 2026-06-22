# 🐳 TP Final — Conteneurisation Docker & Docker Compose

Projet réalisé dans le cadre du module **Conteneurisation / DevOps — Bachelor Développement 2025–2026**

Auteur : **Christ MVE**

GitHub :
https://github.com/Christ-MVE/TP-FINAL-CONTENEURISATION.git

---

## 📌 Présentation

Ce dépôt contient les trois TP de conteneurisation :

* **TP1** : réparation et optimisation d’une image Docker Node.js
* **TP2** : stack multi-services avec Docker Compose, PostgreSQL et Adminer
* **TP3** : création complète d’une application TaskFlow avec frontend, backend et Redis

L’objectif principal est de montrer la maîtrise de :

* Dockerfile
* images Docker
* cache Docker
* utilisateur non-root
* Docker Compose
* volumes
* réseaux Docker
* variables d’environnement
* persistance des données
* services internes non exposés

---

## 📂 Structure du projet

```txt
FINAL/
├── TP1/
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── index.js
│   ├── package.json
│   └── README.md
│
├── TP2/
│   ├── api/
│   ├── frontend/
│   ├── docker-compose.yml
│   ├── .env
│   └── README.md
│
├── TP3/
│   ├── backend/
│   ├── frontend/
│   ├── docker-compose.yml
│   ├── .env.example
│   ├── .dockerignore
│   └── README.md
│
└── README.md
```

---

# 🚀 Lancer les TP

## TP1

```bash
cd TP1
docker build -t tp1 .
docker run --rm -p 3000:3000 tp1
```

Accès :

```txt
http://localhost:3000
```

---

## TP2

```bash
cd TP2
docker compose up --build
```

Accès :

```txt
Frontend : http://localhost:8080
API      : http://localhost:3000/health
Adminer  : http://localhost:8081
```

Connexion Adminer :

```txt
Système : PostgreSQL
Serveur : database
Utilisateur : tp2user
Mot de passe : voir fichier .env
Base : tp2db
```

---

## TP3

```bash
cd TP3
docker compose up --build
```

Accès :

```txt
Frontend : http://localhost:8080
Backend  : http://localhost:3001/health
Redis    : interne uniquement
```

---

# ⚠️ Erreurs fréquentes

## 1. Erreur : port déjà utilisé

Erreur possible :

```txt
Bind for 0.0.0.0:3000 failed: port is already allocated
```

Cela signifie qu’un autre conteneur utilise déjà le port demandé.

Exemple :

* TP1 utilise le port `3000`
* TP2 utilise aussi le port `3000` pour l’API
* TP3 utilise `8080`, comme TP2 pour le frontend

Il ne faut donc pas lancer tous les TP en même temps sans changer les ports.

---

## ✅ Solution recommandée

Avant de lancer un autre TP, arrêter les conteneurs actifs :

```bash
docker ps
```

Puis :

```bash
docker ps -q | % { docker stop $_ }
```

Sur Linux / Mac :

```bash
docker stop $(docker ps -q)
```

Vérifier que tout est arrêté :

```bash
docker ps
```

La liste doit être vide.

Ensuite relancer le TP voulu.

---

## 2. Arrêter un TP Docker Compose

Pour TP2 ou TP3 :

```bash
docker compose down
```

Cela arrête les conteneurs mais garde les volumes.

---

## 3. Supprimer aussi les volumes

Attention : cette commande supprime les données persistées.

```bash
docker compose down -v
```

À utiliser seulement si on veut réinitialiser complètement la base ou Redis.

---

## 4. Voir les conteneurs actifs

```bash
docker ps
```

---

## 5. Voir les logs

Pour TP2 ou TP3 :

```bash
docker compose logs
```

Ou en direct :

```bash
docker compose logs -f
```

---

## 6. Relancer après modification

Après modification d’un fichier frontend, backend ou Dockerfile :

```bash
docker compose up --build
```

Pour TP1 :

```bash
docker build -t tp1 .
docker run --rm -p 3000:3000 tp1
```

---

# 🧪 Vérifications importantes

## TP1

```bash
docker run --rm tp1 whoami
```

Résultat attendu :

```txt
node
```

Vérifier la taille :

```bash
docker images tp1
```

Vérifier l’absence de secrets :

```bash
docker inspect tp1
```

---

## TP2

Vérifier les services :

```bash
docker compose ps
```

Tester l’API :

```txt
http://localhost:3000/health
```

Tester Adminer :

```txt
http://localhost:8081
```

Vérifier que PostgreSQL n’est pas exposé directement sur la machine.

---

## TP3

Vérifier les services :

```bash
docker compose ps
```

Tester le backend :

```txt
http://localhost:3001/health
```

Vérifier Redis :

```bash
docker compose config
```

Le service `cache` ne doit pas contenir de section `ports:`.

Redis doit rester accessible uniquement depuis le backend via le nom de service :

```txt
cache
```

---

# 🧱 Résumé des ports

```txt
TP1
Application Node : 3000

TP2
Frontend : 8080
API      : 3000
Adminer  : 8081
PostgreSQL : interne uniquement

TP3
Frontend : 8080
Backend  : 3001
Redis    : interne uniquement
```

---

# ✅ Résultat final

Les trois TP sont fonctionnels :

* TP1 : image Docker corrigée et sécurisée
* TP2 : stack multi-services avec persistance PostgreSQL
* TP3 : application complète TaskFlow avec Redis interne

Chaque TP peut être lancé indépendamment avec Docker.
