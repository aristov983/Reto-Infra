# ============================================================================
#  Dockerfile · Página de mantenimiento de Pan Comido
#  Node puro, sin dependencias: no hay npm install ni etapa de build.
# ============================================================================
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production \
    PORT=3000
COPY package.json ./
# app/ incluye version.txt cuando lo genera el pipeline de deploy
COPY app ./app
# Nunca como root
USER node
EXPOSE 3000
CMD ["node", "app/server.js"]
