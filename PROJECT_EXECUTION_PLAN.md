# Complete Docker Project Execution Plan
## Construction & Development – Dockerizing and Deploying Applications

---

## **PART 1: Understanding Environment Inconsistency (10 marks)**

### Objective
Demonstrate version mismatch issues and environment inconsistencies

### Steps:

#### 1.1 Uninstall Current Node & Install Node 16
```bash
# Check current Node version
node --version

# On Ubuntu - Uninstall current Node
sudo apt remove nodejs npm -y
sudo apt autoremove -y

# Install Node 16
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify installation
node --version
npm --version
```

#### 1.2 Clone Repository
```bash
# Clone the repository
git clone https://github.com/LaibaImran1500/SCD-25-NodeApp.git
cd SCD-25-NodeApp

# List files
ls -la
```

#### 1.3 Try Running Backend
```bash
# Install dependencies
npm install

# Try to run the application
npm start
# OR
node app.js
```

#### 1.4 Document Errors
**Expected Issues:**
- Missing dependencies
- Version incompatibility with Node 16
- Module not found errors
- Deprecated package warnings
- Environment variable issues

#### Screenshots Required:
✅ Screenshot 1: `node --version` output showing Node 16
✅ Screenshot 2: Error messages when running `npm install`
✅ Screenshot 3: Error messages when running `npm start` or `node app.js`
✅ Screenshot 4: Terminal showing all error logs

---

## **PART 2: Solve Using Docker (15 marks)**

### Objective
Fix the application using Docker containerization

### Steps:

#### 2.1 Identify Correct Node Version
```bash
# Check package.json for Node version requirements
cat package.json | grep "node"
cat package.json | grep "engines"

# Common Node versions for different app types:
# - Node 14.x for older Express apps
# - Node 16.x for mid-range apps
# - Node 18.x or 20.x for modern apps
```

**Justification Document:**
Based on package.json analysis, the application requires Node.js version [X.X.X] because:
1. The dependencies list includes packages compatible with this version
2. The package.json "engines" field specifies this version
3. Testing confirms this version resolves all dependency conflicts

#### 2.2 Create Dockerfile
```dockerfile
# Dockerfile for SCD-25-NodeApp
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy application code
COPY . .

# Expose port
EXPOSE 3000

# Start application
CMD ["node", "app.js"]
```

#### 2.3 Build Docker Image
```bash
# Build the image
docker build -t your-dockerhub-username/scd-nodeapp:v1.0 .

# Verify the image
docker images | grep scd-nodeapp
```

#### 2.4 Test Locally
```bash
# Run the container
docker run -d -p 3000:3000 --name nodeapp-test your-dockerhub-username/scd-nodeapp:v1.0

# Check if running
docker ps

# View logs
docker logs nodeapp-test

# Test the endpoint
curl http://localhost:3000/todo/1
# OR
curl http://localhost:3000
```

#### 2.5 Push to Docker Hub
```bash
# Login to Docker Hub
docker login

# Push the image
docker push your-dockerhub-username/scd-nodeapp:v1.0

# Verify on Docker Hub
# Visit: https://hub.docker.com/r/your-dockerhub-username/scd-nodeapp
```

#### 2.6 Run on Ubuntu Server
```bash
# Pull and run on Ubuntu
docker pull your-dockerhub-username/scd-nodeapp:v1.0
docker run -d -p 3000:3000 --name nodeapp-prod your-dockerhub-username/scd-nodeapp:v1.0

# Test endpoint
curl http://localhost:3000/todo/1
```

#### Screenshots Required:
✅ Screenshot 5: Dockerfile content
✅ Screenshot 6: Docker build process
✅ Screenshot 7: `docker images` showing the built image
✅ Screenshot 8: `docker ps` showing running container
✅ Screenshot 9: `/todo/1` endpoint response (working)
✅ Screenshot 10: Docker Hub showing pushed image

---

## **PART 3: Improve Another Project (15 marks)**

### Repository
https://github.com/LaibaImran1500/SCDProject25

### Features to Implement

#### 3.1 Clone and Setup
```bash
git clone https://github.com/LaibaImran1500/SCDProject25.git
cd SCDProject25

# Create feature branch
git checkout -b feature/improvements
```

#### 3.2 Implement Features

**Feature 1: Search (Case Insensitive)**
- Add search functionality to find vault entries
- Implement case-insensitive search
- Search by name, tags, or content

**Feature 2: Sorting**
- Sort by name (ascending/descending)
- Sort by date (ascending/descending)
- Add sort parameter to API

**Feature 3: Export to Text File**
- Create `/export` endpoint
- Generate `export.txt` with all vault data
- Format data in readable structure

**Feature 4: Automatic Backup System**
- Create `/backups` folder
- Implement automatic backup on data changes
- Include timestamp in backup filename
- Store backups as JSON files

**Feature 5: Display Statistics**
- Total entries count
- Entries by category
- Recent activity count
- Storage usage

**Feature 6: Replace In-Memory DB with MongoDB**
- Install MongoDB driver
- Create MongoDB connection
- Replace array storage with MongoDB collections
- Implement CRUD operations with MongoDB

**Feature 7: Move MongoDB Connection to .env**
- Create `.env` file
- Store `MONGODB_URI` in environment variable
- Use `dotenv` package to load variables

#### 3.3 Git Workflow
```bash
# Make changes and commit regularly
git add .
git commit -m "feat: add search functionality"
git commit -m "feat: add sorting feature"
git commit -m "feat: add export functionality"
git commit -m "feat: implement automatic backups"
git commit -m "feat: add statistics display"
git commit -m "feat: integrate MongoDB"
git commit -m "feat: move config to .env"

# Push feature branch
git push origin feature/improvements

# Create pull request on GitHub
# Merge into main after review
```

#### Screenshots Required:
✅ Screenshot 11: Feature branch in terminal
✅ Screenshot 12: Search feature working (API response)
✅ Screenshot 13: Sorting feature working
✅ Screenshot 14: Export.txt file content
✅ Screenshot 15: Backups folder with timestamped files
✅ Screenshot 16: Statistics endpoint response
✅ Screenshot 17: MongoDB connection logs
✅ Screenshot 18: .env file (hide sensitive data)
✅ Screenshot 19: GitHub showing merged PR

---

## **PART 4: Containerize the Application (10 marks)**

### Objective
Dockerize the improved application

#### 4.1 Create Dockerfile Branch
```bash
git checkout -b docker/containerization
```

#### 4.2 Create Dockerfile for Backend
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5000

CMD ["node", "server.js"]
```

#### 4.3 Build and Run with Docker Desktop
```bash
# Build backend image
docker build -t your-username/scd-vault-backend:v1.0 .

# Run MongoDB container
docker run -d --name mongodb -p 27017:27017 mongo:latest

# Run backend container
docker run -d -p 5000:5000 --name vault-backend \
  -e MONGODB_URI=mongodb://mongodb:27017/vaultdb \
  --link mongodb \
  your-username/scd-vault-backend:v1.0
```

#### 4.4 Verify in Docker Desktop
- Open Docker Desktop
- View running containers
- Check logs for both containers
- View processes and resource usage

#### 4.5 Push to Docker Hub
```bash
docker push your-username/scd-vault-backend:v1.0
```

#### Screenshots Required:
✅ Screenshot 20: Dockerfile content
✅ Screenshot 21: Docker Desktop showing containers
✅ Screenshot 22: Container logs (backend)
✅ Screenshot 23: Container logs (MongoDB)
✅ Screenshot 24: `docker ps` output
✅ Screenshot 25: Docker Hub with pushed image

---

## **PART 5: Manual Deployment on Server (15 marks)**

### Objective
Deploy using Docker CLI with proper networking and volumes

#### Commands:

```bash
# 1. Create Docker network
docker network create vault-network

# 2. Create volume for MongoDB persistence
docker volume create mongodb-data

# 3. Run MongoDB with volume
docker run -d \
  --name mongodb-prod \
  --network vault-network \
  -v mongodb-data:/data/db \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=secure123 \
  mongo:latest

# 4. Run backend with network and environment variables
docker run -d \
  --name vault-backend-prod \
  --network vault-network \
  -p 5000:5000 \
  -e MONGODB_URI=mongodb://admin:secure123@mongodb-prod:27017/vaultdb?authSource=admin \
  -e PORT=5000 \
  -e NODE_ENV=production \
  your-username/scd-vault-backend:v1.0

# 5. Verify deployment
docker ps
docker logs vault-backend-prod
docker logs mongodb-prod

# 6. Test persistence - Add data
curl -X POST http://localhost:5000/api/vault \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Entry","content":"Persistent data"}'

# 7. Stop and remove containers
docker stop vault-backend-prod mongodb-prod
docker rm vault-backend-prod mongodb-prod

# 8. Restart with same volume - Data persists
docker run -d \
  --name mongodb-prod \
  --network vault-network \
  -v mongodb-data:/data/db \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=secure123 \
  mongo:latest

docker run -d \
  --name vault-backend-prod \
  --network vault-network \
  -p 5000:5000 \
  -e MONGODB_URI=mongodb://admin:secure123@mongodb-prod:27017/vaultdb?authSource=admin \
  your-username/scd-vault-backend:v1.0

# 9. Verify data persistence
curl http://localhost:5000/api/vault
```

#### Difficulties Faced:
1. **Network Configuration**: Containers couldn't communicate without custom network
2. **Data Persistence**: Data lost on container restart without volumes
3. **Environment Variables**: MongoDB connection failed without proper auth config
4. **Port Conflicts**: Had to ensure ports weren't already in use
5. **Container Dependencies**: Backend needed to wait for MongoDB to be ready

#### Screenshots Required:
✅ Screenshot 26: Network creation command
✅ Screenshot 27: Volume creation command
✅ Screenshot 28: Both containers running with volumes
✅ Screenshot 29: Data before container destruction
✅ Screenshot 30: Data after container recreation (same data)
✅ Screenshot 31: `docker network ls` and `docker volume ls`

---

## **PART 6: Docker Compose Deployment (15 marks)**

### Objective
Simplify deployment with Docker Compose

#### 6.1 Create docker-compose.yml
```yaml
version: '3.8'

services:
  mongodb:
    image: mongo:latest
    container_name: mongodb
    restart: always
    environment:
      MONGO_INITDB_ROOT_USERNAME: ${MONGO_USERNAME}
      MONGO_INITDB_ROOT_PASSWORD: ${MONGO_PASSWORD}
    volumes:
      - mongodb-data:/data/db
    networks:
      - vault-network
    ports:
      - "27017:27017"

  backend:
    build: .
    container_name: vault-backend
    restart: always
    environment:
      MONGODB_URI: ${MONGODB_URI}
      PORT: ${PORT}
      NODE_ENV: ${NODE_ENV}
    ports:
      - "${PORT}:${PORT}"
    depends_on:
      - mongodb
    networks:
      - vault-network

volumes:
  mongodb-data:
    driver: local

networks:
  vault-network:
    driver: bridge
```

#### 6.2 Create .env File
```env
MONGO_USERNAME=admin
MONGO_PASSWORD=secure123
MONGODB_URI=mongodb://admin:secure123@mongodb:27017/vaultdb?authSource=admin
PORT=5000
NODE_ENV=production
```

#### 6.3 Create .env.example
```env
MONGO_USERNAME=your_username
MONGO_PASSWORD=your_password
MONGODB_URI=mongodb://username:password@mongodb:27017/vaultdb?authSource=admin
PORT=5000
NODE_ENV=production
```

#### 6.4 Deploy with Docker Compose
```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Check status
docker-compose ps

# Stop services
docker-compose down

# Remove volumes (careful!)
docker-compose down -v
```

#### Improvements Over Manual Deployment:
1. **Single Command Deployment**: `docker-compose up` vs multiple docker run commands
2. **Automatic Network Creation**: No manual network creation needed
3. **Service Dependencies**: `depends_on` ensures correct startup order
4. **Environment Management**: Centralized .env file for all variables
5. **Volume Management**: Automatic volume creation and management
6. **Easy Scaling**: Can scale services with `docker-compose up --scale`
7. **Service Discovery**: Services can reference each other by name
8. **Easier Updates**: `docker-compose up --build` rebuilds changed services
9. **Configuration as Code**: All deployment config in version control
10. **Health Checks**: Can add health checks for automatic restarts

#### Screenshots Required:
✅ Screenshot 32: docker-compose.yml content
✅ Screenshot 33: .env file (hide passwords)
✅ Screenshot 34: `docker-compose up` output
✅ Screenshot 35: `docker-compose ps` showing all services
✅ Screenshot 36: Docker Desktop showing compose stack
✅ Screenshot 37: Application working via browser/Postman
✅ Screenshot 38: `docker-compose logs` output

---

## **PART 7: Add Docker Compose to Project Repo (10 marks)**

### Objective
Final integration and fresh deployment test

#### 7.1 Add Docker Files to Repository
```bash
# Ensure you're on main branch
git checkout main
git pull origin main

# Create Docker branch
git checkout -b docker/final-integration

# Add Docker files
git add Dockerfile
git add docker-compose.yml
git add .env.example
git add .dockerignore

# Create .dockerignore
echo "node_modules
npm-debug.log
.env
.git
.DS_Store
backups/*
*.log" > .dockerignore

# Commit
git add .dockerignore
git commit -m "chore: add Docker configuration files"
git push origin docker/final-integration
```

#### 7.2 Create README for Docker
```bash
# Create DOCKER_README.md with deployment instructions
```

#### 7.3 Remove All Local Images
```bash
# List all images
docker images

# Remove project images
docker rmi your-username/scd-vault-backend:v1.0
docker rmi your-username/scd-nodeapp:v1.0

# Remove all unused images
docker image prune -a

# Verify
docker images
```

#### 7.4 Fresh Deployment Test
```bash
# Clone repository fresh
cd ..
rm -rf SCDProject25
git clone https://github.com/your-username/SCDProject25.git
cd SCDProject25

# Create .env from example
cp .env.example .env
# Edit .env with actual values

# Build and run with compose
docker-compose up --build -d

# Wait for services to start
sleep 10

# Test API endpoints
curl http://localhost:5000/api/vault
curl http://localhost:5000/api/stats

# View logs
docker-compose logs
```

#### 7.5 Final GitHub Push
```bash
# Merge to main
git checkout main
git merge docker/final-integration
git push origin main

# Tag release
git tag -a v1.0.0 -m "Production ready with Docker support"
git push origin v1.0.0
```

#### Screenshots Required:
✅ Screenshot 39: docker-compose.yml in repository
✅ Screenshot 40: Empty `docker images` (after cleanup)
✅ Screenshot 41: `docker-compose up --build` output
✅ Screenshot 42: `docker images` showing newly built images
✅ Screenshot 43: All services running successfully
✅ Screenshot 44: API working correctly
✅ Screenshot 45: GitHub repository with Docker files
✅ Screenshot 46: GitHub commit history showing Docker integration
✅ Screenshot 47: README.md with Docker instructions

---

## **VERIFICATION CHECKLIST**

### Part 1 (10 marks)
- [ ] Node 16 installed and verified
- [ ] Repository cloned
- [ ] Errors documented with screenshots
- [ ] Version mismatch issues clearly shown

### Part 2 (15 marks)
- [ ] Correct Node version identified with justification
- [ ] Dockerfile created and working
- [ ] Image built successfully
- [ ] Container runs locally
- [ ] Image pushed to Docker Hub
- [ ] /todo/:id endpoint tested and working
- [ ] Deployment on Ubuntu successful

### Part 3 (15 marks)
- [ ] Search feature implemented (case insensitive)
- [ ] Sorting feature working (name/date, asc/desc)
- [ ] Export to export.txt working
- [ ] Automatic backup system in /backups folder
- [ ] Statistics display implemented
- [ ] MongoDB integrated
- [ ] MongoDB config in .env
- [ ] Feature branch workflow followed
- [ ] Merged into main

### Part 4 (10 marks)
- [ ] Dockerfile for backend created
- [ ] Backend container built and running
- [ ] MongoDB official container running
- [ ] Docker Desktop showing containers
- [ ] Container logs available
- [ ] Image pushed to Docker Hub

### Part 5 (15 marks)
- [ ] Private Docker network created
- [ ] MongoDB volume created
- [ ] Environment variables configured
- [ ] Data persistence verified
- [ ] All commands documented
- [ ] Difficulties explained

### Part 6 (15 marks)
- [ ] docker-compose.yml created
- [ ] Backend service declared
- [ ] Database service declared
- [ ] Networks configured
- [ ] Volumes configured
- [ ] .env file used
- [ ] Deployment successful
- [ ] Improvements documented

### Part 7 (10 marks)
- [ ] docker-compose.yml in repository
- [ ] All Docker files committed
- [ ] Local images removed
- [ ] Fresh deployment test successful
- [ ] Final code pushed to GitHub
- [ ] Release tagged

---

## **ESTIMATED TIMELINE**

- **Part 1**: 1-2 hours
- **Part 2**: 2-3 hours
- **Part 3**: 6-8 hours (main development)
- **Part 4**: 2-3 hours
- **Part 5**: 2-3 hours
- **Part 6**: 2-3 hours
- **Part 7**: 1-2 hours
- **Documentation**: 2-3 hours

**Total**: 18-27 hours

---

## **SUCCESS CRITERIA FOR 100/100**

✅ All features implemented correctly
✅ All Docker configurations working
✅ Complete documentation with screenshots
✅ Clean code with proper comments
✅ Proper Git workflow
✅ All endpoints tested and working
✅ Data persistence verified
✅ Professional report formatting
✅ No errors in final deployment
✅ Repository well-organized

---

**Next Steps**: Let's start implementing! I'll provide all the code files next.

