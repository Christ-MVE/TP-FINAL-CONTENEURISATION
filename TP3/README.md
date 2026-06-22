# TP3 — TaskFlow Docker Compose

Application complète créée pour le TP3.

## Services

- `frontend` : Nginx, accessible sur http://localhost:8080
- `backend` : API Node.js, accessible sur http://localhost:3001
- `cache` : Redis interne, non exposé sur localhost

## Lancement

```bash
docker compose up --build
```

## Tests

Frontend :

```txt
http://localhost:8080
```

Backend :

```bash
curl http://localhost:3001/health
```

Vérifier les conteneurs :

```bash
docker compose ps
```

Vérifier que Redis n'est pas exposé : le service `cache` ne contient aucun `ports:` dans `docker-compose.yml`.

## Persistance Redis

Les données Redis sont stockées dans le volume nommé `redis_data`.
Un `docker compose down` simple conserve les données.
Un `docker compose down -v` supprime le volume.
