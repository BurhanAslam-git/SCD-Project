# Complete Commands Reference
## All Commands Needed for the Project

---

## **PART 1: Environment Inconsistency Commands**

```bash
# Check current Node version
node --version
npm --version

# Uninstall Node (Ubuntu/Debian)
sudo apt remove nodejs npm -y
sudo apt autoremove -y
sudo apt purge nodejs npm -y

# Install Node 16
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify Node 16 installation
node --version  # Should show v16.x.x
npm --version

# Clone repository
git clone https://github.com/LaibaImran1500/SCD-25-NodeApp.git
cd SCD-25-NodeApp

# Check files
ls -la
cat package.json

# Try to install dependencies
npm install

# Try to run application
npm start
# OR
node app.js
# OR
node index.js

# Document all errors that appear
```

---

## **PART 2: Docker Solution Commands**

```bash
# Navigate to project
cd SCD-25-NodeApp

# Check package.json for required Node version
cat package.json | grep "node"
cat package.json | grep "engines"

# Create Dockerfile (use text editor)
nano Dockerfile
# OR
vim Dockerfile

# Build Docker image
docker build -t your-username/scd-nodeapp:v1.0 .

# Verify image was built
docker images | grep scd-nodeapp

# Run container locally
docker run -d -p 3000:3000 --name nodeapp-test your-username/scd-nodeapp:v1.0

# Check if container is running
docker ps
docker ps -a

# View container logs
docker logs nodeapp-test
docker logs -f nodeapp-test  # Follow logs

# Test the application
curl http://localhost:3000
curl http://localhost:3000/todo/1

# Enter container for debugging (if needed)
docker exec -it nodeapp-test sh

# Stop and remove container
docker stop nodeapp-test
docker rm nodeapp-test

# Login to Docker Hub
docker login
# Enter username and password

# Tag image (if needed)
docker tag scd-nodeapp:v1.0 your-username/scd-nodeapp:v1.0

# Push to Docker Hub
docker push your-username/scd-nodeapp:v1.0

# Verify on Docker Hub
# Visit: https://hub.docker.com/r/your-username/scd-nodeapp

# Pull and run on Ubuntu server
docker pull your-username/scd-nodeapp:v1.0
docker run -d -p 3000:3000 --name nodeapp-prod your-username/scd-nodeapp:v1.0

# Test on server
curl http://localhost:3000/todo/1
```

---

## **PART 3: Feature Implementation Commands**

```bash
# Clone the second repository
git clone https://github.com/LaibaImran1500/SCDProject25.git
cd SCDProject25

# Check current branch
git branch

# Create feature branch
git checkout -b feature/improvements

# Verify branch
git branch

# Install dependencies
npm install

# Install additional packages needed
npm install mongoose dotenv --save

# Create .env file
cp .env.example .env
nano .env

# Run application locally for testing
npm start
# OR
node server.js

# Test MongoDB connection
# Make sure MongoDB is running locally
sudo systemctl status mongod
# OR
docker run -d -p 27017:27017 --name mongodb mongo:latest

# Test endpoints with curl
curl http://localhost:5000/api/vault
curl -X POST http://localhost:5000/api/vault \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","content":"Sample content","category":"test"}'

# Test search
curl "http://localhost:5000/api/vault/search?q=test"

# Test sorting
curl "http://localhost:5000/api/vault/sort?by=name&order=asc"
curl "http://localhost:5000/api/vault/sort?by=date&order=desc"

# Test export
curl http://localhost:5000/api/export
cat export.txt

# Test statistics
curl http://localhost:5000/api/stats

# Test backups
curl http://localhost:5000/api/backups
ls -la backups/

# Git workflow - commit features
git add server.js package.json
git commit -m "feat: add search functionality"

git add server.js
git commit -m "feat: implement sorting feature"

git add server.js
git commit -m "feat: add export to file functionality"

git add server.js
git commit -m "feat: implement automatic backup system"

git add server.js
git commit -m "feat: add statistics dashboard"

git add server.js package.json
git commit -m "feat: integrate MongoDB database"

git add .env.example server.js
git commit -m "feat: move MongoDB config to environment variables"

# Push feature branch
git push origin feature/improvements

# Create Pull Request on GitHub
# Go to GitHub repository
# Click "Compare & pull request"
# Add description and create PR

# Merge locally (after PR approval)
git checkout main
git pull origin main
git merge feature/improvements

# Push to main
git push origin main

# Delete feature branch (optional)
git branch -d feature/improvements
git push origin --delete feature/improvements
```

---

## **PART 4: Containerization Commands**

```bash
# Ensure you're in project directory
cd SCDProject25

# Create Docker branch
git checkout -b docker/containerization

# Create Dockerfile
nano Dockerfile

# Create .dockerignore
nano .dockerignore

# Build backend image
docker build -t your-username/vault-backend:v1.0 .

# Verify image
docker images | grep vault-backend

# Create network
docker network create vault-network

# Run MongoDB container
docker run -d \
  --name mongodb \
  --network vault-network \
  -p 27017:27017 \
  mongo:latest

# Wait for MongoDB to start
sleep 5

# Check MongoDB is running
docker ps | grep mongodb
docker logs mongodb

# Run backend container
docker run -d \
  --name vault-backend \
  --network vault-network \
  -p 5000:5000 \
  -e MONGODB_URI=mongodb://mongodb:27017/vaultdb \
  -e PORT=5000 \
  your-username/vault-backend:v1.0

# Check both containers
docker ps

# View backend logs
docker logs vault-backend
docker logs -f vault-backend

# View MongoDB logs
docker logs mongodb

# Test application
curl http://localhost:5000
curl http://localhost:5000/health
curl http://localhost:5000/api/vault

# View in Docker Desktop
# Open Docker Desktop application
# Go to Containers section
# Check both containers are running

# Check resource usage
docker stats

# Push backend image to Docker Hub
docker login
docker push your-username/vault-backend:v1.0

# Clean up
docker stop vault-backend mongodb
docker rm vault-backend mongodb
```

---

## **PART 5: Manual Deployment Commands**

```bash
# 1. Create Docker network
docker network create vault-network

# Verify network
docker network ls | grep vault-network
docker network inspect vault-network

# 2. Create volume for MongoDB
docker volume create mongodb-data

# Verify volume
docker volume ls | grep mongodb-data
docker volume inspect mongodb-data

# 3. Run MongoDB with volume and network
docker run -d \
  --name mongodb-prod \
  --network vault-network \
  -v mongodb-data:/data/db \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=secure123 \
  -p 27017:27017 \
  mongo:latest

# Wait for MongoDB to initialize
sleep 10

# Check MongoDB logs
docker logs mongodb-prod

# 4. Run backend with environment variables
docker run -d \
  --name vault-backend-prod \
  --network vault-network \
  -p 5000:5000 \
  -e MONGODB_URI=mongodb://admin:secure123@mongodb-prod:27017/vaultdb?authSource=admin \
  -e PORT=5000 \
  -e NODE_ENV=production \
  your-username/vault-backend:v1.0

# Check backend logs
docker logs vault-backend-prod

# 5. Verify both containers are running
docker ps

# 6. Test the application
curl http://localhost:5000/health

# 7. Add test data
curl -X POST http://localhost:5000/api/vault \
  -H "Content-Type: application/json" \
  -d '{"name":"Persistent Test","content":"This data should persist","category":"test"}'

# 8. Verify data was created
curl http://localhost:5000/api/vault

# 9. Test persistence - Stop and remove containers
docker stop vault-backend-prod mongodb-prod
docker rm vault-backend-prod mongodb-prod

# 10. Verify containers are gone
docker ps -a

# 11. Recreate MongoDB with SAME volume
docker run -d \
  --name mongodb-prod \
  --network vault-network \
  -v mongodb-data:/data/db \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=secure123 \
  -p 27017:27017 \
  mongo:latest

# Wait for MongoDB
sleep 10

# 12. Recreate backend
docker run -d \
  --name vault-backend-prod \
  --network vault-network \
  -p 5000:5000 \
  -e MONGODB_URI=mongodb://admin:secure123@mongodb-prod:27017/vaultdb?authSource=admin \
  -e PORT=5000 \
  -e NODE_ENV=production \
  your-username/vault-backend:v1.0

# 13. Verify data persisted
curl http://localhost:5000/api/vault
# Should show the "Persistent Test" entry created earlier

# 14. List all commands for documentation
echo "Network: vault-network"
echo "Volume: mongodb-data"
docker network ls | grep vault
docker volume ls | grep mongodb
docker ps

# Clean up (optional)
docker stop vault-backend-prod mongodb-prod
docker rm vault-backend-prod mongodb-prod
docker network rm vault-network
# docker volume rm mongodb-data  # Be careful - this deletes data!
```

---

## **PART 6: Docker Compose Commands**

```bash
# Ensure you're in project directory
cd SCDProject25

# Create docker-compose.yml
nano docker-compose.yml

# Create .env file (copy from .env.example)
cp .env.example .env
nano .env

# Verify files
ls -la docker-compose.yml .env

# Start services with Docker Compose
docker-compose up -d

# View logs (all services)
docker-compose logs

# Follow logs
docker-compose logs -f

# View logs for specific service
docker-compose logs backend
docker-compose logs mongodb

# Check service status
docker-compose ps

# Check detailed service info
docker-compose config

# Test application
curl http://localhost:5000
curl http://localhost:5000/health
curl http://localhost:5000/api/vault

# Add test data
curl -X POST http://localhost:5000/api/vault \
  -H "Content-Type: application/json" \
  -d '{"name":"Compose Test","content":"Data via compose","category":"test"}'

# Scale backend service (if needed)
docker-compose up -d --scale backend=2

# View service logs in real-time
docker-compose logs -f --tail=50

# Stop services (keeps containers)
docker-compose stop

# Start services again
docker-compose start

# Restart services
docker-compose restart

# Stop and remove containers
docker-compose down

# Stop and remove containers + volumes
docker-compose down -v

# Rebuild and start services
docker-compose up -d --build

# View resource usage
docker-compose top

# Execute command in running service
docker-compose exec backend sh
docker-compose exec mongodb mongosh

# Pull latest images
docker-compose pull

# Validate compose file
docker-compose config --quiet
```

---

## **PART 7: Final Integration Commands**

```bash
# Ensure you're on main branch
git checkout main
git pull origin main

# Verify current branch
git branch

# Create final Docker branch (if not already created)
git checkout -b docker/final-integration

# Add all Docker files
git add Dockerfile
git add docker-compose.yml
git add .env.example
git add .dockerignore

# Create Docker README
nano DOCKER_README.md
git add DOCKER_README.md

# Commit Docker configuration
git commit -m "chore: add Docker configuration for production deployment"

# Push to GitHub
git push origin docker/final-integration

# Create Pull Request on GitHub
# Merge after review

# Switch to main
git checkout main
git pull origin main

# Tag release
git tag -a v1.0.0 -m "Production ready with Docker support"
git push origin v1.0.0

# List all images before cleanup
docker images

# Remove all project images
docker rmi your-username/vault-backend:v1.0
docker rmi your-username/scd-nodeapp:v1.0

# Remove all unused images
docker image prune -a -f

# Verify images are removed
docker images

# Clean up containers
docker container prune -f

# Clean up volumes (careful!)
docker volume prune -f

# Clean up networks
docker network prune -f

# Full system cleanup (very careful!)
docker system prune -a --volumes -f

# Clone repository fresh (simulate new deployment)
cd ..
mv SCDProject25 SCDProject25.backup
git clone https://github.com/your-username/SCDProject25.git
cd SCDProject25

# Copy .env from example
cp .env.example .env

# Edit .env with actual values
nano .env

# Build and run with Docker Compose
docker-compose up --build -d

# Wait for services to start
sleep 15

# Check services status
docker-compose ps

# View startup logs
docker-compose logs

# Test all endpoints
echo "Testing health endpoint..."
curl http://localhost:5000/health

echo "Testing vault endpoint..."
curl http://localhost:5000/api/vault

echo "Testing stats endpoint..."
curl http://localhost:5000/api/stats

# Add sample data
curl -X POST http://localhost:5000/api/vault \
  -H "Content-Type: application/json" \
  -d '{"name":"Production Entry","content":"Live data","category":"production"}'

# Verify data
curl http://localhost:5000/api/vault

# View final running containers
docker ps

# View images
docker images

# Success! Take screenshots
```

---

## **Useful Docker Debugging Commands**

```bash
# View container resource usage
docker stats

# Inspect container details
docker inspect vault-backend

# View container processes
docker top vault-backend

# Copy files from container
docker cp vault-backend:/app/export.txt ./export-backup.txt

# Copy files to container
docker cp ./config.json vault-backend:/app/config.json

# View container IP address
docker inspect -f '{{range.NetworkSettings.Networks}}{{.IPAddress}}{{end}}' vault-backend

# View all networks
docker network ls

# Inspect network
docker network inspect vault-network

# View all volumes
docker volume ls

# Inspect volume
docker volume inspect mongodb-data

# View Docker disk usage
docker system df

# Clean up everything (nuclear option)
docker system prune -a --volumes

# Export container as tar
docker export vault-backend > vault-backend.tar

# Save image as tar
docker save your-username/vault-backend:v1.0 > vault-backend-image.tar

# Load image from tar
docker load < vault-backend-image.tar

# View Docker events in real-time
docker events

# View container diff (changes)
docker diff vault-backend
```

---

## **MongoDB Commands**

```bash
# Connect to MongoDB in container
docker exec -it mongodb mongosh

# Inside MongoDB shell:
show dbs
use vaultdb
show collections
db.vaults.find()
db.vaults.find().pretty()
db.vaults.countDocuments()
db.stats()
exit

# MongoDB with authentication
docker exec -it mongodb mongosh -u admin -p secure123 --authenticationDatabase admin

# Backup MongoDB
docker exec mongodb mongodump --out /backup

# Restore MongoDB
docker exec mongodb mongorestore /backup

# Export specific collection
docker exec mongodb mongoexport --db=vaultdb --collection=vaults --out=/tmp/vaults.json

# Import collection
docker exec mongodb mongoimport --db=vaultdb --collection=vaults --file=/tmp/vaults.json
```

---

## **Testing API Endpoints**

```bash
# Health Check
curl http://localhost:5000/health

# Get all vault entries
curl http://localhost:5000/api/vault

# Get single entry (replace ID)
curl http://localhost:5000/api/vault/507f1f77bcf86cd799439011

# Create entry
curl -X POST http://localhost:5000/api/vault \
  -H "Content-Type: application/json" \
  -d '{
    "name": "My Secret",
    "content": "This is secret content",
    "category": "personal",
    "tags": ["important", "private"]
  }'

# Update entry (replace ID)
curl -X PUT http://localhost:5000/api/vault/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Secret",
    "content": "Updated content",
    "category": "work"
  }'

# Delete entry (replace ID)
curl -X DELETE http://localhost:5000/api/vault/507f1f77bcf86cd799439011

# Search entries
curl "http://localhost:5000/api/vault/search?q=secret"

# Sort by name ascending
curl "http://localhost:5000/api/vault/sort?by=name&order=asc"

# Sort by date descending
curl "http://localhost:5000/api/vault/sort?by=date&order=desc"

# Export data
curl http://localhost:5000/api/export

# Get statistics
curl http://localhost:5000/api/stats

# List backups
curl http://localhost:5000/api/backups
```

---

## **Git Commands Summary**

```bash
# Check status
git status

# View branches
git branch
git branch -a

# Create and switch to new branch
git checkout -b feature/new-feature

# Switch branches
git checkout main

# Stage files
git add .
git add filename.js

# Commit changes
git commit -m "commit message"

# Push to remote
git push origin branch-name

# Pull latest changes
git pull origin main

# Merge branch
git merge feature-branch

# Delete branch locally
git branch -d feature-branch

# Delete branch remotely
git push origin --delete feature-branch

# View commit history
git log
git log --oneline

# View remote URLs
git remote -v

# Tag a release
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin v1.0.0

# View tags
git tag
git show v1.0.0
```

---

## **Quick Reference: Common Issues & Solutions**

```bash
# Port already in use
sudo lsof -i :5000
sudo kill -9 <PID>

# Docker daemon not running
sudo systemctl start docker
sudo systemctl status docker

# Permission denied (Docker)
sudo usermod -aG docker $USER
newgrp docker

# Container won't start - check logs
docker logs container-name
docker logs --tail 50 container-name

# Can't connect to MongoDB
docker exec -it mongodb mongosh
docker logs mongodb

# Image won't build - clean cache
docker builder prune
docker build --no-cache -t image-name .

# Out of disk space
docker system df
docker system prune -a --volumes

# Container keeps restarting
docker logs container-name
docker inspect container-name
```

---

**Remember to replace `your-username` with your actual Docker Hub username!**

