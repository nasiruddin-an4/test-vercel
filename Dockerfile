# ===============================
# Stage 1: Dependencies
# ===============================
FROM node:20-bullseye AS deps
WORKDIR /app

# Copy package files and install dependencies
COPY package.json package-lock.json ./
RUN npm ci

# ===============================
# Stage 2: Build
# ===============================
FROM node:20-bullseye AS builder
WORKDIR /app

# Copy node_modules
COPY --from=deps /app/node_modules ./node_modules

# Copy application code
COPY . .

# Copy environment variables for build
COPY .env.production .env

ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=4000

# Build the Next.js app
RUN npm run build

# ===============================
# Stage 3: Runner
# ===============================
FROM node:20-bullseye AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=4000

# Create non-root user
RUN addgroup -g 1001 -S nodejs \
    && adduser -S nextjs -u 1001

# Copy standalone build
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

USER nextjs
EXPOSE 4000

CMD ["node", "server.js"]
