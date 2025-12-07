# Dockerfile for Vault CRUD Application
# Multi-stage build for production optimization

# Stage 1: Base
FROM node:18-alpine AS base

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Stage 2: Dependencies
FROM base AS dependencies

# Install all dependencies (including dev dependencies for building)
RUN npm ci

# Stage 3: Production
FROM base AS production

# Install only production dependencies
RUN npm ci --only=production

# Copy application code
COPY . .

# Create backups directory
RUN mkdir -p backups

# Expose application port
EXPOSE 5000

# Add healthcheck
HEALTHCHECK --interval=30s --timeout=3s --start-period=40s --retries=3 \
  CMD node -e "require('http').get('http://localhost:5000/health', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

# Set non-root user for security
USER node

# Start application
CMD ["node", "server.js"]

