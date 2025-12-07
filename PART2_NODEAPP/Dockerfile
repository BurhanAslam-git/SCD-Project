# Dockerfile for SCD-25-NodeApp
# This Dockerfile solves the environment inconsistency issues from Part 1

# Use Node.js 18 LTS (Long Term Support) on Alpine Linux for minimal size
# Alpine Linux is chosen for its small footprint (~5MB base)
FROM node:18-alpine

# Add metadata labels for better image management
LABEL maintainer="your-email@example.com"
LABEL description="Containerized Node.js application for SCD Project"
LABEL version="1.0"

# Set the working directory inside the container
# All subsequent commands will run from this directory
WORKDIR /app

# Copy package.json and package-lock.json first
# This enables Docker layer caching - dependencies are only reinstalled if these files change
COPY package*.json ./

# Install dependencies
# --production flag installs only production dependencies (excludes devDependencies)
# --quiet reduces output noise
RUN npm ci --only=production --quiet

# Copy the rest of the application code
# Copying code after installing dependencies leverages Docker's layer caching
COPY . .

# Create a non-root user for security
# Running as root inside containers is a security risk
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001

# Change ownership of application files to nodejs user
RUN chown -R nodejs:nodejs /app

# Switch to non-root user
USER nodejs

# Expose the port the app runs on
# This is documentation and doesn't actually publish the port
EXPOSE 3000

# Add health check
# Docker will check if the container is healthy by hitting this endpoint
HEALTHCHECK --interval=30s --timeout=3s --start-period=40s --retries=3 \
    CMD node -e "require('http').get('http://localhost:3000', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

# Set environment variable
ENV NODE_ENV=production

# Start the application
# Use the exact command from package.json or direct node command
CMD ["node", "app.js"]

# Alternative if your app uses index.js:
# CMD ["node", "index.js"]

# Or if package.json has a start script:
# CMD ["npm", "start"]

