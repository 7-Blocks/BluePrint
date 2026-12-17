FROM node:22-bookworm-slim

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

COPY prisma ./prisma
RUN npx prisma generate --schema prisma/schema.prisma && npm prune --omit=dev

COPY collab-server/server.js ./collab-server/server.js
ENV NODE_ENV=production
EXPOSE 1234
CMD ["node", "collab-server/server.js"]
