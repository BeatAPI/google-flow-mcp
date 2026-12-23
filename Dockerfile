FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev --ignore-scripts --no-audit --no-fund
COPY index.mjs client.mjs ./
USER node
CMD ["node", "index.mjs"]
