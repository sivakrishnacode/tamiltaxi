# Tamil Taxi API image. Build from the repo root (npm workspaces):
#   docker build -f apps/api/Dockerfile -t tamiltaxi-api .
FROM node:24-alpine AS deps
WORKDIR /repo
COPY package.json package-lock.json ./
COPY apps/api/package.json apps/api/
COPY apps/passenger/package.json apps/passenger/
COPY apps/driver/package.json apps/driver/
COPY packages/tamiltaxi_ui/package.json packages/tamiltaxi_ui/
COPY packages/tamiltaxi_data/package.json packages/tamiltaxi_data/
RUN npm ci --workspace=@tamiltaxi/api --include-workspace-root=false --no-audit --no-fund

FROM deps AS build
COPY apps/api apps/api
WORKDIR /repo/apps/api
# prisma generate reads prisma.config.ts, which needs a URL (not used to connect).
RUN DATABASE_URL=postgresql://build:build@localhost:5432/build npx prisma generate && npx nest build

FROM node:24-alpine AS runtime
ENV NODE_ENV=production
WORKDIR /repo
RUN apk add --no-cache tini && addgroup -S tamiltaxi && adduser -S tamiltaxi -G tamiltaxi
COPY --from=build /repo/node_modules ./node_modules
COPY --from=build /repo/apps/api/node_modules ./apps/api/node_modules
COPY --from=build /repo/apps/api/package.json ./apps/api/package.json
COPY --from=build /repo/apps/api/dist ./apps/api/dist
COPY --from=build /repo/apps/api/prisma ./apps/api/prisma
COPY --from=build /repo/apps/api/prisma.config.ts ./apps/api/prisma.config.ts
COPY --from=build /repo/apps/api/src/generated ./apps/api/src/generated
# The seed and admin:login scripts (tsx) import these source files directly.
COPY --from=build /repo/apps/api/src/modules/geo/h3.util.ts ./apps/api/src/modules/geo/h3.util.ts
COPY --from=build /repo/apps/api/src/core/auth/password.ts ./apps/api/src/core/auth/password.ts
COPY apps/api/docker-entrypoint.sh ./apps/api/docker-entrypoint.sh
# KYC uploads (a named volume in docker-compose; the directory must exist so the volume inherits the owner).
RUN mkdir -p /data/uploads && chown tamiltaxi:tamiltaxi /data/uploads
ENV UPLOAD_DIR=/data/uploads
WORKDIR /repo/apps/api
USER tamiltaxi
EXPOSE 3000
HEALTHCHECK --interval=15s --timeout=3s --start-period=20s --retries=5 \
  CMD wget -qO- http://127.0.0.1:3000/health || exit 1
ENTRYPOINT ["/sbin/tini", "--", "sh", "./docker-entrypoint.sh"]
