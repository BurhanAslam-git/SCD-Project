# Docker Deployment Guide
## Complete Guide for Running the Vault Application with Docker

---

## 📋 **Table of Contents**
1. [Prerequisites](#prerequisites)
2. [Quick Start](#quick-start)
3. [Detailed Installation](#detailed-installation)
4. [Configuration](#configuration)
5. [Running the Application](#running-the-application)
6. [API Documentation](#api-documentation)
7. [Troubleshooting](#troubleshooting)
8. [Production Deployment](#production-deployment)
9. [Backup and Restore](#backup-and-restore)

---

## 🔧 **Prerequisites**

### **Required Software:**
- Docker Engine 20.10.0 or higher
- Docker Compose 2.0.0 or higher
- Git (for cloning repository)

### **System Requirements:**
- **OS**: Linux, macOS, or Windows with WSL2
- **RAM**: Minimum 2GB available
- **Disk**: 1GB free space
- **Ports**: 5000, 27017 (must be available)

### **Installing Docker:**

#### **Ubuntu/Debian:**
```bash
# Update package index
sudo apt-get update

# Install dependencies
sudo apt-get install -y ca-certificates curl gnupg lsb-release

# Add Docker's official GPG key
sudo mkdir -p /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg

# Set up repository
echo \
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu \
  $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

# Install Docker Engine
sudo apt-get update
sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin

# Add your user to docker group
sudo usermod -aG docker $USER
newgrp docker

# Verify installation
docker --version
docker compose version
```

#### **macOS:**
```bash
# Install via Homebrew
brew install --cask docker

# Or download Docker Desktop from:
# https://www.docker.com/products/docker-desktop
```

#### **Windows:**
Download and install Docker Desktop from:
https://www.docker.com/products/docker-desktop

---

## 🚀 **Quick Start**

```bash
# 1. Clone the repository
git clone https://github.com/your-username/SCDProject25.git
cd SCDProject25

# 2. Create environment file
cp .env.example .env

# 3. Start all services
docker-compose up -d

# 4. Check if services are running
docker-compose ps

# 5. Test the API
curl http://localhost:5000/health
```

---

## 📦 **Detailed Installation**

### **Step 1: Clone Repository**
```bash
git clone https://github.com/your-username/SCDProject25.git
cd SCDProject25
```

### **Step 2: Environment Configuration**
```bash
# Copy the example environment file
cp .env.example .env

# Edit with your preferred editor
nano .env
# OR
vim .env
```

**Configure the following variables:**
```env
# Server Configuration
PORT=5000
NODE_ENV=production

# MongoDB Configuration
MONGO_USERNAME=admin
MONGO_PASSWORD=your_secure_password_here
MONGO_DATABASE=vaultdb
MONGO_PORT=27017

# MongoDB Connection String
MONGODB_URI=mongodb://admin:your_secure_password_here@mongodb:27017/vaultdb?authSource=admin
```

**⚠️ Security Note:** Change the default password in production!

### **Step 3: Build and Start Services**
```bash
# Build images and start containers
docker-compose up -d --build

# View logs (optional)
docker-compose logs -f

# Exit logs with Ctrl+C
```

### **Step 4: Verify Deployment**
```bash
# Check container status
docker-compose ps

# Should show:
# NAME              STATUS          PORTS
# vault-backend     Up (healthy)    0.0.0.0:5000->5000/tcp
# vault-mongodb     Up (healthy)    0.0.0.0:27017->27017/tcp

# Test health endpoint
curl http://localhost:5000/health

# Test vault endpoint
curl http://localhost:5000/api/vault
```

---

## ⚙️ **Configuration**

### **Environment Variables**

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `PORT` | Backend server port | 5000 | No |
| `NODE_ENV` | Environment mode | production | No |
| `MONGO_USERNAME` | MongoDB root username | admin | Yes |
| `MONGO_PASSWORD` | MongoDB root password | - | Yes |
| `MONGO_DATABASE` | Database name | vaultdb | No |
| `MONGODB_URI` | Complete MongoDB connection string | - | Yes |

### **Port Configuration**

Default ports used:
- **Backend API**: 5000
- **MongoDB**: 27017

To change ports, modify in `.env`:
```env
PORT=8080  # Custom backend port
MONGO_PORT=27018  # Custom MongoDB port
```

And update `docker-compose.yml`:
```yaml
services:
  backend:
    ports:
      - "${PORT}:${PORT}"
  mongodb:
    ports:
      - "${MONGO_PORT}:27017"
```

---

## 🏃 **Running the Application**

### **Start Services**
```bash
# Start in detached mode (background)
docker-compose up -d

# Start in foreground (see logs)
docker-compose up
```

### **Stop Services**
```bash
# Stop containers (keeps containers)
docker-compose stop

# Stop and remove containers
docker-compose down

# Stop and remove containers + volumes (⚠️ deletes data!)
docker-compose down -v
```

### **Restart Services**
```bash
# Restart all services
docker-compose restart

# Restart specific service
docker-compose restart backend
```

### **View Logs**
```bash
# All services
docker-compose logs

# Follow logs
docker-compose logs -f

# Specific service
docker-compose logs backend

# Last 50 lines
docker-compose logs --tail=50
```

### **Execute Commands in Containers**
```bash
# Access backend shell
docker-compose exec backend sh

# Access MongoDB shell
docker-compose exec mongodb mongosh -u admin -p your_password

# Run npm commands
docker-compose exec backend npm run some-script
```

---

## 📚 **API Documentation**

### **Base URL**
```
http://localhost:5000
```

### **Endpoints**

#### **Health Check**
```bash
GET /health

Response:
{
  "status": "OK",
  "timestamp": "2024-01-01T12:00:00.000Z",
  "uptime": 3600,
  "database": "Connected"
}
```

#### **Get All Vault Entries**
```bash
GET /api/vault

Response:
{
  "count": 10,
  "data": [...]
}
```

#### **Get Single Entry**
```bash
GET /api/vault/:id

Response:
{
  "data": {
    "_id": "...",
    "name": "Entry Name",
    "content": "Entry Content",
    ...
  }
}
```

#### **Create Entry**
```bash
POST /api/vault
Content-Type: application/json

{
  "name": "My Entry",
  "content": "Secret content",
  "category": "personal",
  "tags": ["important", "private"]
}

Response:
{
  "message": "Vault entry created successfully",
  "data": {...}
}
```

#### **Update Entry**
```bash
PUT /api/vault/:id
Content-Type: application/json

{
  "name": "Updated Name",
  "content": "Updated Content"
}

Response:
{
  "message": "Vault entry updated successfully",
  "data": {...}
}
```

#### **Delete Entry**
```bash
DELETE /api/vault/:id

Response:
{
  "message": "Vault entry deleted successfully",
  "data": {...}
}
```

#### **Search Entries**
```bash
GET /api/vault/search?q=keyword

Response:
{
  "query": "keyword",
  "count": 5,
  "data": [...]
}
```

#### **Sort Entries**
```bash
GET /api/vault/sort?by=name&order=asc
# or
GET /api/vault/sort?by=date&order=desc

Parameters:
- by: "name" or "date"
- order: "asc" or "desc"

Response:
{
  "sortBy": "name",
  "order": "ascending",
  "count": 10,
  "data": [...]
}
```

#### **Export Data**
```bash
GET /api/export

Response:
{
  "message": "Data exported successfully",
  "file": "export.txt",
  "entries": 10
}
```

#### **Get Statistics**
```bash
GET /api/stats

Response:
{
  "summary": {
    "totalEntries": 100,
    "recentActivity": {...}
  },
  "categories": [...],
  "topTags": [...]
}
```

#### **List Backups**
```bash
GET /api/backups

Response:
{
  "count": 15,
  "backups": [...]
}
```

### **Testing with curl**

```bash
# Create entry
curl -X POST http://localhost:5000/api/vault \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","content":"Test content","category":"test"}'

# Get all entries
curl http://localhost:5000/api/vault

# Search
curl "http://localhost:5000/api/vault/search?q=test"

# Sort
curl "http://localhost:5000/api/vault/sort?by=name&order=asc"

# Export
curl http://localhost:5000/api/export

# Statistics
curl http://localhost:5000/api/stats
```

---

## 🔧 **Troubleshooting**

### **Problem: Port Already in Use**
```bash
# Check what's using the port
sudo lsof -i :5000
# OR
sudo netstat -nlp | grep :5000

# Kill the process
sudo kill -9 <PID>

# Or use different port in .env
PORT=8080
```

### **Problem: Cannot Connect to MongoDB**
```bash
# Check MongoDB container logs
docker-compose logs mongodb

# Verify MongoDB is running
docker-compose ps mongodb

# Test MongoDB connection
docker-compose exec mongodb mongosh \
  -u admin -p your_password --authenticationDatabase admin

# Inside mongosh:
show dbs
use vaultdb
db.vaults.find()
```

### **Problem: Backend Container Keeps Restarting**
```bash
# Check backend logs
docker-compose logs backend

# Common issues:
# 1. MongoDB not ready - wait 10-15 seconds
# 2. Wrong MONGODB_URI in .env
# 3. Missing dependencies - rebuild image

# Rebuild backend
docker-compose up -d --build backend
```

### **Problem: Data Loss After Restart**
```bash
# Check if volume exists
docker volume ls | grep mongodb

# Inspect volume
docker volume inspect mongodb-data

# Ensure docker-compose.yml has volumes section:
volumes:
  mongodb-data:

# Never use: docker-compose down -v (deletes volumes!)
```

### **Problem: Permission Denied Errors**
```bash
# Fix Docker permissions
sudo usermod -aG docker $USER
newgrp docker

# Or run with sudo (not recommended)
sudo docker-compose up -d
```

### **Problem: Out of Disk Space**
```bash
# Check Docker disk usage
docker system df

# Clean up unused resources
docker system prune

# Remove unused images
docker image prune -a

# Remove unused volumes (careful!)
docker volume prune
```

---

## 🚀 **Production Deployment**

### **Security Checklist**

- ✅ Change default MongoDB password
- ✅ Use strong passwords (min 16 characters)
- ✅ Enable firewall (allow only necessary ports)
- ✅ Use HTTPS with reverse proxy (nginx/traefik)
- ✅ Enable MongoDB authentication
- ✅ Set up regular backups
- ✅ Monitor logs for suspicious activity
- ✅ Keep Docker and images updated
- ✅ Use secrets management (Docker secrets, Vault)
- ✅ Limit container resources

### **Recommended Reverse Proxy (Nginx)**

```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        proxy_pass http://localhost:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### **Resource Limits**

Add to `docker-compose.yml`:
```yaml
services:
  backend:
    deploy:
      resources:
        limits:
          cpus: '1'
          memory: 512M
        reservations:
          cpus: '0.5'
          memory: 256M
  
  mongodb:
    deploy:
      resources:
        limits:
          cpus: '2'
          memory: 1G
        reservations:
          cpus: '1'
          memory: 512M
```

### **Monitoring**

```bash
# View resource usage
docker stats

# Continuous monitoring
docker stats --no-stream

# Specific container
docker stats vault-backend
```

---

## 💾 **Backup and Restore**

### **Backup MongoDB Data**

```bash
# Create backup directory
mkdir -p ./backups/mongodb

# Export database
docker-compose exec mongodb mongodump \
  --username=admin \
  --password=your_password \
  --authenticationDatabase=admin \
  --db=vaultdb \
  --out=/backup

# Copy from container to host
docker cp mongodb:/backup ./backups/mongodb/$(date +%Y%m%d-%H%M%S)
```

### **Restore MongoDB Data**

```bash
# Copy backup to container
docker cp ./backups/mongodb/20240101-120000 mongodb:/backup

# Restore database
docker-compose exec mongodb mongorestore \
  --username=admin \
  --password=your_password \
  --authenticationDatabase=admin \
  --db=vaultdb \
  /backup/vaultdb
```

### **Automated Backup Script**

```bash
#!/bin/bash
# save as: backup.sh

BACKUP_DIR="./backups/mongodb"
DATE=$(date +%Y%m%d-%H%M%S)
BACKUP_PATH="$BACKUP_DIR/$DATE"

mkdir -p $BACKUP_PATH

# Create backup
docker-compose exec -T mongodb mongodump \
  --username=admin \
  --password=${MONGO_PASSWORD} \
  --authenticationDatabase=admin \
  --db=vaultdb \
  --archive --gzip > $BACKUP_PATH/vault-backup.gz

echo "Backup created: $BACKUP_PATH/vault-backup.gz"

# Keep only last 7 backups
ls -t $BACKUP_DIR | tail -n +8 | xargs -I {} rm -rf $BACKUP_DIR/{}
```

**Make executable and run:**
```bash
chmod +x backup.sh
./backup.sh
```

**Schedule with cron:**
```bash
crontab -e

# Add line (daily backup at 2 AM):
0 2 * * * /path/to/backup.sh >> /path/to/backup.log 2>&1
```

---

## 📞 **Support**

### **Issues and Bug Reports**
Open an issue on GitHub: [Your Repository URL]/issues

### **Documentation**
- Full API documentation: [Link]
- Docker documentation: https://docs.docker.com
- MongoDB documentation: https://docs.mongodb.com

### **Contact**
- Email: your-email@example.com
- GitHub: @your-username

---

## 📄 **License**
MIT License - see LICENSE file

---

**Last Updated**: [Current Date]
**Version**: 1.0.0

