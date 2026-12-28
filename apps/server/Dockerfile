# ─── Server Dockerfile ─────────────────────────────────────────────────────────
# Uses tsx to run TypeScript in production (compatible with npm workspaces)
FROM node:24-alpine

# Prisma vereist OpenSSL op Alpine Linux
RUN apk upgrade --no-cache && apk add --no-cache openssl

WORKDIR /app

# Copy workspace configuration
COPY package.json package-lock.json tsconfig.base.json ./
COPY packages/shared/package.json ./packages/shared/
COPY apps/server/package.json ./apps/server/
COPY apps/web/package.json ./apps/web/

# Alleen de pakketten van de server zelf (inclusief tsx en prisma), niet de bouwtools van de website
RUN npm ci --workspace apps/server --workspace packages/shared --include-workspace-root=false

# Copy source files
COPY packages/shared/ ./packages/shared/
COPY apps/server/ ./apps/server/

# Generate Prisma client
WORKDIR /app/apps/server
RUN npx prisma generate

# npm is na het bouwen niet meer nodig en bevat eigen, soms lekke pakketten
RUN rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx
ENV PATH=/app/node_modules/.bin:$PATH

EXPOSE 3001

ENTRYPOINT ["sh", "entrypoint.sh"]
