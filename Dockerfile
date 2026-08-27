# Sistema de Inventarios — imagen de producción
#
# Build:  docker build -t sistema-inventarios .
# Run:    docker run --env-file config/.env -p 3000:3000 sistema-inventarios

# ---- Etapa 1: instalar dependencias de producción ----
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install --omit=dev && npm cache clean --force

# ---- Etapa 2: imagen final ----
FROM node:22-alpine
ENV NODE_ENV=production
WORKDIR /app

# Usuario sin privilegios para ejecutar la aplicación
RUN addgroup -S app && adduser -S app -G app

COPY --from=deps /app/node_modules ./node_modules
COPY package.json ./
COPY backend ./backend
COPY frontend ./frontend

USER app

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD node -e "require('http').get('http://127.0.0.1:'+(process.env.PORT||3000)+'/api/test/health',r=>process.exit(r.statusCode===200?0:1)).on('error',()=>process.exit(1))"

CMD ["node", "backend/src/index.js"]
