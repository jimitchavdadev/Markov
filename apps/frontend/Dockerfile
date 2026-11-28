# Multi-stage production build for Markov Next.js Studio
FROM oven/bun:1-slim AS builder

WORKDIR /app

# Copy root package files
COPY package.json ./
COPY packages/ui ./packages/ui
COPY apps/frontend ./apps/frontend

# Install dependencies and build frontend
RUN bun install
RUN cd apps/frontend && bun run build

# Production minimal runtime image
FROM oven/bun:1-slim AS runner

WORKDIR /app

ENV NODE_ENV=production \
    PORT=3000

# Copy application artifacts
COPY --from=builder /app/apps/frontend ./apps/frontend
COPY --from=builder /app/packages/ui ./packages/ui
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

WORKDIR /app/apps/frontend

# Use unprivileged bun user
USER bun

EXPOSE 3000

CMD ["bun", "run", "start"]
