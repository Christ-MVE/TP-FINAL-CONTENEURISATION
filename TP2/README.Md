# 🐳 TP2 — Docker Compose : Stack multi-services

Projet réalisé dans le cadre du module **Conteneurisation / DevOps — Bachelor Développement 2025–2026**

Auteur : **Christ MVE**

---

# 📌 Objectif

Ce TP avait pour objectif de construire une architecture multi-services avec **Docker Compose** afin de lancer une application complète avec une seule commande.

L’application repose sur :

* un frontend web
* une API Node.js
* une base PostgreSQL
* une interface d’administration Adminer

L’objectif était également d’assurer la persistance des données et une configuration propre via `.env`.

---

# 🧱 Stack

* Docker
* Docker Compose
* Node.js
* PostgreSQL
* Adminer
* Nginx

---

# 🏗 Architecture

```txt
Frontend (8080)
      ↓
API Node (3000)
      ↓
PostgreSQL
      ↓
Adminer (8081)
```

---

# 📂 Structure

```txt
TP2/
├── api/
│   ├── Dockerfile
│   ├── index.js
│   └── package.json
│
├── frontend/
│   ├── Dockerfile
│   └── index.html
│
├── docker-compose.yml
├── .env
└── README.md
```

---

# 🚀 Lancement

Build + lancement :

```bash
docker compose up --build
```

Lancement arrière-plan :

```bash
docker compose up -d
```

Arrêt :

```bash
docker compose down
```

---

# 🌐 Accès

Frontend :

```txt
http://localhost:8080
```

API :

```txt
http://localhost:3000/health
```

Adminer :

```txt
http://localhost:8081
```

Connexion Adminer :

```txt
Système : PostgreSQL
Serveur : database
Utilisateur : tp2user
Mot de passe : défini dans .env
Base : tp2db
```

---

# 🔐 Configuration

Les informations sensibles ne sont pas stockées directement dans Compose.

Exemple :

```env
DB_PASSWORD=change-moi
```

Utilisation :

```yaml
POSTGRES_PASSWORD: ${DB_PASSWORD}
```

---

# 💾 Persistance

Les données PostgreSQL sont conservées grâce à un volume Docker nommé.

Vérification :

```bash
docker compose down
docker compose up -d
```

Les messages restent disponibles après redémarrage.

---

# ✅ Résultats

✔ Frontend fonctionnel
✔ API connectée
✔ PostgreSQL opérationnel
✔ Adminer intégré
✔ Données persistantes
✔ Variables sécurisées via `.env`

---

# 👨‍💻 Auteur

**Christ MVE**

GitHub :

https://github.com/Christ-MVE/TP-FINAL-CONTENEURISATION.git
