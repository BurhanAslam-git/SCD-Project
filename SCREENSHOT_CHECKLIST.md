# Screenshot Checklist for 100/100 Marks
## Complete List of Required Screenshots with Instructions

---

## **GENERAL SCREENSHOT GUIDELINES**

### **Quality Requirements:**
- ✅ High resolution (at least 1920x1080)
- ✅ Clear, readable text
- ✅ Full terminal window visible
- ✅ Proper context (show relevant information)
- ✅ Include timestamps where relevant
- ✅ Annotate if necessary (arrows, highlights)

### **Naming Convention:**
```
Part{N}_Screenshot{M}_{Description}.png

Examples:
Part1_Screenshot1_Node16_Version.png
Part2_Screenshot5_Dockerfile_Content.png
Part3_Screenshot12_Search_Feature.png
```

### **Organization:**
Create a folder structure:
```
Screenshots/
├── Part1/
├── Part2/
├── Part3/
├── Part4/
├── Part5/
├── Part6/
└── Part7/
```

---

## **PART 1: Environment Inconsistency (10 marks)**

### 📸 Screenshot 1: Node Version 16 Installed
**Command**: `node --version && npm --version`
**What to show**:
- Terminal with command
- Node version showing v16.x.x
- npm version visible
- Username and hostname visible in prompt

**Critical Points**:
- Must clearly show version 16
- Include full terminal window
- Show command prompt with path

---

### 📸 Screenshot 2: Repository Cloned
**Command**: `ls -la SCD-25-NodeApp/`
**What to show**:
- Directory listing of cloned repository
- package.json file visible
- All project files listed
- File permissions and sizes

**Critical Points**:
- Show complete file structure
- Timestamp of clone operation
- Git folder present

---

### 📸 Screenshot 3: npm install Errors
**Command**: `npm install`
**What to show**:
- Complete error output
- Dependency conflicts
- Version mismatch messages
- npm ERR! messages
- Error stack trace

**Critical Points**:
- Capture ALL error messages
- Show full terminal scrollback
- Include npm version in output

---

### 📸 Screenshot 4: Application Startup Errors
**Command**: `npm start` or `node app.js`
**What to show**:
- Runtime errors
- Module not found errors
- Syntax errors (if any)
- Stack traces
- Port binding issues (if any)

**Critical Points**:
- Show complete error output
- Include line numbers in errors
- Show process termination

---

## **PART 2: Docker Solution (15 marks)**

### 📸 Screenshot 5: Dockerfile Content
**Command**: `cat Dockerfile` or open in editor
**What to show**:
- Complete Dockerfile contents
- FROM statement with Node version
- All build steps
- EXPOSE and CMD instructions
- Comments explaining steps

**Critical Points**:
- Must show ENTIRE Dockerfile
- Line numbers visible (if using editor)
- Syntax highlighting helpful

---

### 📸 Screenshot 6: Docker Build Process
**Command**: `docker build -t username/scd-nodeapp:v1.0 .`
**What to show**:
- Build steps executing
- Layer creation messages
- Package installation
- Successfully built message
- Final image ID

**Critical Points**:
- Show complete build process
- Include all layers
- Show successful completion

---

### 📸 Screenshot 7: Docker Images List
**Command**: `docker images | grep scd-nodeapp`
**What to show**:
- Image name and tag
- Image ID
- Creation timestamp
- Size of image

**Critical Points**:
- Show your image in the list
- Include repository name
- Show image size

---

### 📸 Screenshot 8: Container Running
**Command**: `docker ps`
**What to show**:
- Container ID
- Image name
- Status (Up X minutes)
- Port mappings (0.0.0.0:3000->3000/tcp)
- Container name

**Critical Points**:
- Show container is UP
- Port mapping clearly visible
- Include column headers

---

### 📸 Screenshot 9: Endpoint Testing
**Command**: `curl http://localhost:3000/todo/1` or browser screenshot
**What to show**:
- HTTP request
- JSON response
- Status code (if using browser)
- Response data structure

**Critical Points**:
- Show successful response
- Data must be valid
- Include full JSON

---

### 📸 Screenshot 10: Docker Hub Repository
**Browser**: Navigate to Docker Hub
**What to show**:
- Your Docker Hub profile
- Repository name: scd-nodeapp
- Tag: v1.0
- Public visibility
- Push timestamp
- Image size on hub

**Critical Points**:
- Must show YOUR repository
- Tag must be visible
- Show public access

---

## **PART 3: Feature Implementation (15 marks)**

### 📸 Screenshot 11: Feature Branch Creation
**Command**: `git branch` and `git log --oneline`
**What to show**:
- Current branch: feature/improvements
- Branch listing
- Recent commits
- Commit messages for features

**Critical Points**:
- Show active branch marker (*)
- Include multiple feature commits
- Show semantic commit messages

---

### 📸 Screenshot 12: Search Feature Working
**Command**: `curl "http://localhost:5000/api/vault/search?q=test"`
**What to show**:
- curl command with query
- JSON response with search results
- Query parameter visible
- Count of results
- Matched entries

**Critical Points**:
- Show case-insensitive matching
- Multiple results if possible
- Include full JSON response

---

### 📸 Screenshot 13: Sorting Feature Working
**Command**: 
```bash
curl "http://localhost:5000/api/vault/sort?by=name&order=asc"
```
**What to show**:
- curl command with parameters
- Sorted JSON response
- Order clearly visible in data
- Sort metadata in response

**Critical Points**:
- Show alphabetical or date sorting
- Order must be verifiable
- Include sort parameters in output

---

### 📸 Screenshot 14: Export File Content
**Command**: `cat export.txt | head -50`
**What to show**:
- export.txt file content
- Formatted vault entries
- Entry separators
- Metadata (timestamps, IDs)
- At least 2-3 complete entries

**Critical Points**:
- Show proper formatting
- Include all entry fields
- Show export header

---

### 📸 Screenshot 15: Backups Folder
**Command**: `ls -lh backups/`
**What to show**:
- Multiple backup files
- Timestamped filenames
- File sizes
- Creation dates/times
- Backup naming pattern

**Critical Points**:
- Show at least 3-5 backup files
- Timestamps must be different
- Show operation types in names

---

### 📸 Screenshot 16: Statistics Endpoint
**Command**: `curl http://localhost:5000/api/stats`
**What to show**:
- Complete statistics JSON
- Total entries count
- Category breakdown
- Recent activity count
- Top tags
- Storage info

**Critical Points**:
- Show all statistics fields
- Numbers must be realistic
- Include formatted output

---

### 📸 Screenshot 17: MongoDB Connection Logs
**Command**: `docker logs vault-backend | grep -i mongo`
**What to show**:
- MongoDB connection success message
- Connection string (hide password)
- Database name
- Successful authentication
- Collection access logs

**Critical Points**:
- Show "Connected to MongoDB"
- Include database name
- No error messages

---

### 📸 Screenshot 18: .env.example File
**Command**: `cat .env.example`
**What to show**:
- Environment variable template
- MongoDB URI format
- PORT configuration
- Comments explaining variables
- No actual passwords

**Critical Points**:
- Show complete file
- Include all variables
- Show example values

---

### 📸 Screenshot 19: GitHub Merged PR
**Browser**: GitHub Pull Request page
**What to show**:
- Pull Request title
- Merged status (purple "Merged" badge)
- Merge commit details
- Commit count
- Files changed count
- feature/improvements → main

**Critical Points**:
- Must show MERGED status
- Include timestamp
- Show branch names

---

## **PART 4: Containerization (10 marks)**

### 📸 Screenshot 20: Dockerfile Content (Part 4)
**Command**: `cat Dockerfile`
**What to show**:
- Multi-stage Dockerfile
- Base, dependencies, production stages
- WORKDIR, COPY, RUN instructions
- Health check command
- USER node instruction

**Critical Points**:
- Show complete Dockerfile
- All stages visible
- Optimization techniques evident

---

### 📸 Screenshot 21: Docker Desktop - Containers
**Application**: Docker Desktop
**What to show**:
- Containers tab active
- Both containers running (green status)
- Container names: mongodb, vault-backend
- Port mappings visible
- Status: "Running"

**Critical Points**:
- Both containers must be green
- Show port columns
- Include container names

---

### 📸 Screenshot 22: Backend Container Logs
**Docker Desktop or command**: `docker logs vault-backend`
**What to show**:
- Server startup messages
- Port binding confirmation
- MongoDB connection success
- API endpoints listed
- No error messages

**Critical Points**:
- Show "Server running on port"
- MongoDB connection message
- Startup banner

---

### 📸 Screenshot 23: MongoDB Container Logs
**Command**: `docker logs mongodb`
**What to show**:
- MongoDB startup messages
- Version information
- Listening on port 27017
- Authentication enabled
- Ready for connections

**Critical Points**:
- Show "waiting for connections"
- Port 27017 mentioned
- No error messages

---

### 📸 Screenshot 24: Docker ps Output
**Command**: `docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"`
**What to show**:
- Both containers listed
- Status showing uptime
- Port mappings
- Container names

**Critical Points**:
- Both containers UP
- Correct port mappings
- Include table headers

---

### 📸 Screenshot 25: Docker Hub - Backend Image
**Browser**: Docker Hub repository
**What to show**:
- Repository: vault-backend
- Tag: v1.0
- Last pushed timestamp
- Image size
- Pull command visible

**Critical Points**:
- Show YOUR repository
- Tag must match
- Public visibility

---

## **PART 5: Manual Deployment (15 marks)**

### 📸 Screenshot 26: Network Creation
**Commands**:
```bash
docker network create vault-network
docker network ls | grep vault
docker network inspect vault-network
```
**What to show**:
- Creation command
- Network ID returned
- Network in list
- Network details (bridge driver)

**Critical Points**:
- Show successful creation
- Include network ID
- Show network type

---

### 📸 Screenshot 27: Volume Creation
**Commands**:
```bash
docker volume create mongodb-data
docker volume ls | grep mongodb
docker volume inspect mongodb-data
```
**What to show**:
- Creation command
- Volume name in list
- Mount point path
- Driver type (local)

**Critical Points**:
- Show successful creation
- Include mount point
- Show driver info

---

### 📸 Screenshot 28: Containers with Volumes
**Command**: 
```bash
docker ps --format "table {{.Names}}\t{{.Mounts}}\t{{.Status}}"
```
**What to show**:
- Both containers
- Volume mounts visible
- mongodb-data mount
- Running status

**Critical Points**:
- Show volume mounts
- Both containers running
- Include mount points

---

### 📸 Screenshot 29: Data Before Destruction
**Command**: `curl http://localhost:5000/api/vault`
**What to show**:
- API response with data
- Entry IDs and content
- Timestamp of request
- Entry count

**Critical Points**:
- Show actual data
- Include entry details
- Note the entry count

---

### 📸 Screenshot 30: Data After Recreation
**Commands**:
```bash
# After recreating containers
curl http://localhost:5000/api/vault
```
**What to show**:
- SAME data as screenshot 29
- Matching entry IDs
- Same content
- Persistence proven

**Critical Points**:
- Data must match screenshot 29
- Show same entry IDs
- Include comparison note

---

### 📸 Screenshot 31: Network and Volume Lists
**Commands**:
```bash
docker network ls
docker volume ls
```
**What to show**:
- vault-network in network list
- mongodb-data in volume list
- Creation timestamps
- Driver types

**Critical Points**:
- Both resources visible
- Show full lists
- Include column headers

---

## **PART 6: Docker Compose (15 marks)**

### 📸 Screenshot 32: docker-compose.yml Content
**Command**: `cat docker-compose.yml` or editor
**What to show**:
- Complete compose file
- version specification
- services: mongodb and backend
- networks declaration
- volumes declaration
- environment variables
- depends_on configuration
- health checks

**Critical Points**:
- Show COMPLETE file
- All sections visible
- Proper YAML indentation
- Syntax highlighting helpful

---

### 📸 Screenshot 33: .env File (Sanitized)
**Command**: `cat .env` (manually hide passwords in image editor)
**What to show**:
- Environment variables
- PORT=5000
- MONGODB_URI format
- Hide actual passwords with *****

**Critical Points**:
- Show structure, not secrets
- Include variable names
- Mask sensitive values

---

### 📸 Screenshot 34: docker-compose up Output
**Command**: `docker-compose up -d`
**What to show**:
- Creating network message
- Creating volume messages
- Building/pulling images
- Creating containers
- Starting containers
- Success messages

**Critical Points**:
- Show all steps
- Include timestamps
- Show completion message

---

### 📸 Screenshot 35: docker-compose ps
**Command**: `docker-compose ps`
**What to show**:
- Service names
- Status (Up)
- Ports mapping
- Both services healthy

**Critical Points**:
- Both services UP
- Health status if shown
- Port mappings visible

---

### 📸 Screenshot 36: Docker Desktop - Compose Stack
**Application**: Docker Desktop
**What to show**:
- Compose project name
- Both services grouped
- Stack overview
- Green status indicators
- Port mappings

**Critical Points**:
- Show grouped services
- All green status
- Project name visible

---

### 📸 Screenshot 37: Application Working
**Browser or Postman**: Test API endpoints
**What to show**:
- GET request to /api/vault
- Response JSON
- Status 200 OK
- Data returned
- Browser/Postman interface

**Critical Points**:
- Show successful response
- Include status code
- Show formatted JSON

---

### 📸 Screenshot 38: docker-compose logs
**Command**: `docker-compose logs --tail=30`
**What to show**:
- Logs from both services
- Color-coded by service
- Recent log entries
- No error messages
- Service names in logs

**Critical Points**:
- Show logs from BOTH services
- Include timestamps
- No errors visible

---

## **PART 7: Final Integration (10 marks)**

### 📸 Screenshot 39: Repository with Docker Files
**Browser**: GitHub repository
**What to show**:
- Repository file list
- Dockerfile visible
- docker-compose.yml visible
- .env.example visible
- .dockerignore visible
- DOCKER_README.md visible
- Recent commits

**Critical Points**:
- All Docker files present
- Proper file organization
- Recent commit timestamps

---

### 📸 Screenshot 40: Empty Docker Images
**Command**: `docker images`
**What to show**:
- Empty or minimal image list
- Header row visible
- REPOSITORY column
- TAG column
- Show cleanup was done

**Critical Points**:
- No project images listed
- Show command was run
- Include table headers

---

### 📸 Screenshot 41: docker-compose up --build
**Command**: `docker-compose up --build -d`
**What to show**:
- Building services from scratch
- Step-by-step build output
- Installing dependencies
- Creating containers
- Success message

**Critical Points**:
- Show BUILD process
- Include all layers
- Show completion

---

### 📸 Screenshot 42: New Images Built
**Command**: `docker images`
**What to show**:
- Freshly built images
- vault-backend image
- mongo image
- Recent creation timestamps
- Image sizes

**Critical Points**:
- Show newly created images
- Include timestamps
- Show both images

---

### 📸 Screenshot 43: All Services Running
**Command**: `docker-compose ps`
**What to show**:
- Both services Up
- Healthy status
- Correct ports
- Proper names
- Uptime visible

**Critical Points**:
- Both services healthy
- Recent start times
- Correct configuration

---

### 📸 Screenshot 44: API Working Correctly
**Multiple Commands**:
```bash
curl http://localhost:5000/health
curl http://localhost:5000/api/vault
curl http://localhost:5000/api/stats
```
**What to show**:
- Three successful API calls
- All return valid JSON
- Status 200 responses
- Proper data structure

**Critical Points**:
- All endpoints working
- No errors
- Valid responses

---

### 📸 Screenshot 45: GitHub with Docker Files
**Browser**: GitHub repository main page
**What to show**:
- Complete file listing
- All Docker files present
- README.md visible
- Latest commit message
- Commit timestamp
- Repository description

**Critical Points**:
- Show main branch
- Docker files visible in listing
- Recent commits shown

---

### 📸 Screenshot 46: Git Commit History
**Browser**: GitHub commits page
**What to show**:
- Commit list
- Semantic commit messages
- Docker integration commits
- Merge commits
- Feature commits
- Timestamps

**Critical Points**:
- Show multiple commits
- Include commit messages
- Show proper workflow

---

### 📸 Screenshot 47: README with Docker Instructions
**Browser**: GitHub README.md displayed
**What to show**:
- Deployment instructions section
- Docker commands visible
- Environment setup steps
- API documentation section
- Prerequisites listed

**Critical Points**:
- Show Docker section
- Include commands
- Professional formatting

---

## **BONUS SCREENSHOTS (Recommended)**

### 📸 Bonus 1: Health Check Verification
**Command**: `docker inspect vault-backend | grep -A 10 Health`
**What to show**: Health check configuration and status

---

### 📸 Bonus 2: MongoDB Data in Database
**Command**: `docker exec -it mongodb mongosh`
**What to show**: Actual MongoDB shell with data queries

---

### 📸 Bonus 3: Container Resource Usage
**Command**: `docker stats --no-stream`
**What to show**: CPU, memory usage of containers

---

### 📸 Bonus 4: Export.txt File Content
**Command**: `cat export.txt | head -100`
**What to show**: Formatted export file with multiple entries

---

### 📸 Bonus 5: Backup Files with Timestamps
**Command**: `ls -lh backups/ && cat backups/backup-CREATE-*.json | head -50`
**What to show**: Backup file content

---

## **SCREENSHOT ORGANIZATION TIPS**

### **For Report Submission:**
1. **Create PDF**: Compile all screenshots into a single PDF
2. **Add Captions**: Label each screenshot clearly
3. **Group by Part**: Organize by project parts
4. **Include Explanations**: Add brief text explaining each screenshot
5. **Maintain Quality**: Ensure all text is readable

### **Naming Template:**
```
Part1_01_Node16_Installation.png
Part1_02_Repository_Clone.png
Part1_03_NPM_Install_Errors.png
Part1_04_Runtime_Errors.png
Part2_05_Dockerfile_Content.png
...
```

### **Quality Checklist:**
- ✅ All text readable
- ✅ Full terminal window visible
- ✅ Proper contrast
- ✅ No personal sensitive information visible
- ✅ Timestamp visible where relevant
- ✅ Command prompt visible
- ✅ File names: Professional and descriptive

---

## **FINAL VERIFICATION**

Before submission, verify you have:
- ✅ At least 47 screenshots
- ✅ All 7 parts covered
- ✅ All screenshots properly labeled
- ✅ All screenshots high quality
- ✅ Screenshots organized by part
- ✅ Sensitive information masked
- ✅ Proper file naming
- ✅ Compiled into report document

---

**Total Screenshots Required: 47 (minimum) + 5 bonus = 52 screenshots**

**This comprehensive collection will ensure maximum marks for visual documentation!**

