# Use Bun official image as base
FROM oven/bun:1 AS base
WORKDIR /app

# Install dependencies into temp directory
# This will cache dependencies unless they change
FROM base AS install
RUN mkdir -p /temp/prod
COPY package.json bun.lock /temp/prod/
RUN cd /temp/prod && bun install --frozen-lockfile --production --ignore-scripts

# Copy production dependencies and source code
FROM base AS release
COPY --from=install /temp/prod/node_modules node_modules
COPY . .

# Set environment variables
ENV NODE_ENV=production
ENV PORT=8000

# Create data directory
RUN mkdir -p /app/data

# Expose the port
EXPOSE 8000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD bun run src/health.ts || exit 1

# Run the application
USER bun
CMD ["bun", "run", "src/index.ts"]
