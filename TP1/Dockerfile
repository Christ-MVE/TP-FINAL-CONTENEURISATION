FROM node:20-alpine

WORKDIR /app

# Cache Docker
COPY package*.json ./

RUN npm install --omit=dev

# Copier le reste du projet
COPY index.js ./

# Build
RUN npm run build

# Dossier d'écriture pour les messages
RUN mkdir -p /app/data \
    && chown -R node:node /app

# Sécurité
USER node

EXPOSE 3000

CMD ["node", "dist/index.js"]