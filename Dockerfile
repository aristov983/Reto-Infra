# ============================================================================
#  Dockerfile · Página de mantenimiento de Pan Comido
#  Node puro, sin dependencias: no hay npm install ni etapa de build.
# ============================================================================
FROM node:26-alpine

# Seguridad (Trivy): la app arranca con "node app/server.js" y no usa npm,
# yarn ni corepack. Los sacamos de la imagen porque traen librerías internas
# con CVEs, y actualizamos los paquetes de Alpine a sus versiones parcheadas.
RUN apk upgrade --no-cache \
 && rm -rf /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/corepack \
           /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack \
           /usr/local/bin/yarn /usr/local/bin/yarnpkg /opt/yarn-*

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
