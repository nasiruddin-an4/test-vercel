# ===============================
# Stage 1: Dependencies
# ===============================
FROM node:20-alpine AS deps
WORKDIR /app

COPY package.json package-lock.json ./
# Install ALL dependencies (dev + prod) for build
RUN npm ci

# ===============================
# Stage 2: Build
# ===============================
FROM node:20-alpine AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED=1

# Build Next.js app
RUN npm run build

# ===============================
# Stage 3: Runner
# ===============================
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Add non-root user
RUN addgroup -g 1001 -S nodejs \
 && adduser -S nextjs -u 1001

# Install CA certificates (needed for HTTPS)
RUN apk add --no-cache ca-certificates

# Copy standalone output
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

USER nextjs
EXPOSE 4000

CMD ["node", "server.js"]
