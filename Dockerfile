# ---------- build do PWA ----------
FROM node:22-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# valida todo o conteúdo (lances legais, mates, referências) e gera dist/
RUN npm run validate && npm run build

# ---------- imagem final ----------
FROM node:22-bookworm-slim
ENV NODE_ENV=production \
    PORT=8080 \
    DATA_DIR=/data
WORKDIR /app
# Stockfish nativo: deixa a análise dos seus erros bem mais rápida
RUN apt-get update \
 && apt-get install -y --no-install-recommends stockfish ca-certificates \
 && rm -rf /var/lib/apt/lists/*
COPY package.json package-lock.json ./
RUN npm ci --omit=dev \
 && cd node_modules/stockfish/bin \
 && rm -f stockfish-19.js stockfish-19.wasm stockfish-19-single.* stockfish-19-lite.js stockfish-19-lite.wasm stockfish-19-asm.js
COPY --from=build /app/dist ./dist
COPY server ./server
VOLUME /data
EXPOSE 8080
HEALTHCHECK --interval=60s --timeout=5s CMD node -e "fetch('http://localhost:8080/api/status').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "--no-warnings=ExperimentalWarning", "server/index.mjs"]
