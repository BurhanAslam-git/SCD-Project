// Enhanced Node.js Vault System with All Features
// Part 3 Implementation - Complete Backend

require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS middleware
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    next();
});

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/vaultdb';

mongoose.connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => {
    console.log('✅ Connected to MongoDB successfully');
    console.log(`📊 Database: ${mongoose.connection.name}`);
})
.catch((err) => {
    console.error('❌ MongoDB connection error:', err);
    console.log('⚠️  Starting without database - using fallback');
});

// Mongoose Schema
const vaultSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    content: {
        type: String,
        required: true
    },
    category: {
        type: String,
        default: 'general'
    },
    tags: [{
        type: String
    }],
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Update timestamp on save
vaultSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

const Vault = mongoose.model('Vault', vaultSchema);

// Ensure backups directory exists
const BACKUPS_DIR = path.join(__dirname, 'backups');
async function ensureBackupsDir() {
    try {
        await fs.mkdir(BACKUPS_DIR, { recursive: true });
        console.log('📁 Backups directory ready');
    } catch (err) {
        console.error('Error creating backups directory:', err);
    }
}

// Automatic Backup Function
async function createBackup(operation, data) {
    try {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const backupFileName = `backup-${operation}-${timestamp}.json`;
        const backupPath = path.join(BACKUPS_DIR, backupFileName);
        
        const allData = await Vault.find({});
        const backupData = {
            timestamp: new Date().toISOString(),
            operation: operation,
            trigger: data || null,
            data: allData,
            count: allData.length
        };
        
        await fs.writeFile(backupPath, JSON.stringify(backupData, null, 2));
        console.log(`💾 Backup created: ${backupFileName}`);
        
        return backupFileName;
    } catch (err) {
        console.error('❌ Backup error:', err);
        throw err;
    }
}

// ROUTES

// Home Route
app.get('/', (req, res) => {
    res.json({
        message: 'Vault API Server',
        version: '2.0.0',
        features: [
            'MongoDB Integration',
            'Case-insensitive Search',
            'Multi-field Sorting',
            'Data Export',
            'Automatic Backups',
            'Statistics Dashboard'
        ],
        endpoints: {
            vault: {
                getAll: 'GET /api/vault',
                getOne: 'GET /api/vault/:id',
                create: 'POST /api/vault',
                update: 'PUT /api/vault/:id',
                delete: 'DELETE /api/vault/:id',
                search: 'GET /api/vault/search?q=keyword',
                sort: 'GET /api/vault/sort?by=name&order=asc'
            },
            features: {
                export: 'GET /api/export',
                stats: 'GET /api/stats',
                backups: 'GET /api/backups'
            }
        }
    });
});

// 1. CREATE - Add new vault entry
app.post('/api/vault', async (req, res) => {
    try {
        const { name, content, category, tags } = req.body;
        
        if (!name || !content) {
            return res.status(400).json({
                error: 'Name and content are required'
            });
        }
        
        const newEntry = new Vault({
            name,
            content,
            category: category || 'general',
            tags: tags || []
        });
        
        await newEntry.save();
        
        // Create backup after adding
        await createBackup('CREATE', { name, id: newEntry._id });
        
        res.status(201).json({
            message: 'Vault entry created successfully',
            data: newEntry
        });
    } catch (err) {
        console.error('Error creating entry:', err);
        res.status(500).json({
            error: 'Failed to create vault entry',
            details: err.message
        });
    }
});

// 2. READ ALL - Get all vault entries
app.get('/api/vault', async (req, res) => {
    try {
        const entries = await Vault.find({}).sort({ createdAt: -1 });
        
        res.json({
            count: entries.length,
            data: entries
        });
    } catch (err) {
        console.error('Error fetching entries:', err);
        res.status(500).json({
            error: 'Failed to fetch vault entries',
            details: err.message
        });
    }
});

// 3. READ ONE - Get single vault entry
app.get('/api/vault/:id', async (req, res) => {
    try {
        const entry = await Vault.findById(req.params.id);
        
        if (!entry) {
            return res.status(404).json({
                error: 'Vault entry not found'
            });
        }
        
        res.json({
            data: entry
        });
    } catch (err) {
        console.error('Error fetching entry:', err);
        res.status(500).json({
            error: 'Failed to fetch vault entry',
            details: err.message
        });
    }
});

// 4. UPDATE - Update vault entry
app.put('/api/vault/:id', async (req, res) => {
    try {
        const { name, content, category, tags } = req.body;
        
        const entry = await Vault.findByIdAndUpdate(
            req.params.id,
            {
                name,
                content,
                category,
                tags,
                updatedAt: Date.now()
            },
            { new: true, runValidators: true }
        );
        
        if (!entry) {
            return res.status(404).json({
                error: 'Vault entry not found'
            });
        }
        
        // Create backup after update
        await createBackup('UPDATE', { name, id: entry._id });
        
        res.json({
            message: 'Vault entry updated successfully',
            data: entry
        });
    } catch (err) {
        console.error('Error updating entry:', err);
        res.status(500).json({
            error: 'Failed to update vault entry',
            details: err.message
        });
    }
});

// 5. DELETE - Delete vault entry
app.delete('/api/vault/:id', async (req, res) => {
    try {
        const entry = await Vault.findById(req.params.id);
        
        if (!entry) {
            return res.status(404).json({
                error: 'Vault entry not found'
            });
        }
        
        // Create backup before deletion
        await createBackup('DELETE', { name: entry.name, id: entry._id });
        
        await Vault.findByIdAndDelete(req.params.id);
        
        res.json({
            message: 'Vault entry deleted successfully',
            data: entry
        });
    } catch (err) {
        console.error('Error deleting entry:', err);
        res.status(500).json({
            error: 'Failed to delete vault entry',
            details: err.message
        });
    }
});

// 6. SEARCH - Case-insensitive search
app.get('/api/vault/search', async (req, res) => {
    try {
        const { q } = req.query;
        
        if (!q) {
            return res.status(400).json({
                error: 'Search query parameter "q" is required'
            });
        }
        
        // Case-insensitive search across name, content, category, and tags
        const searchRegex = new RegExp(q, 'i');
        
        const results = await Vault.find({
            $or: [
                { name: searchRegex },
                { content: searchRegex },
                { category: searchRegex },
                { tags: searchRegex }
            ]
        });
        
        res.json({
            query: q,
            count: results.length,
            data: results
        });
    } catch (err) {
        console.error('Error searching entries:', err);
        res.status(500).json({
            error: 'Search failed',
            details: err.message
        });
    }
});

// 7. SORT - Sort by name or date
app.get('/api/vault/sort', async (req, res) => {
    try {
        const { by, order } = req.query;
        
        // Default sorting
        let sortBy = 'createdAt';
        let sortOrder = -1; // descending
        
        // Validate sort field
        if (by) {
            if (by === 'name') {
                sortBy = 'name';
            } else if (by === 'date') {
                sortBy = 'createdAt';
            } else {
                return res.status(400).json({
                    error: 'Invalid sort field. Use "name" or "date"'
                });
            }
        }
        
        // Validate sort order
        if (order) {
            if (order === 'asc') {
                sortOrder = 1;
            } else if (order === 'desc') {
                sortOrder = -1;
            } else {
                return res.status(400).json({
                    error: 'Invalid sort order. Use "asc" or "desc"'
                });
            }
        }
        
        const sortCriteria = {};
        sortCriteria[sortBy] = sortOrder;
        
        const entries = await Vault.find({}).sort(sortCriteria);
        
        res.json({
            sortBy: sortBy,
            order: sortOrder === 1 ? 'ascending' : 'descending',
            count: entries.length,
            data: entries
        });
    } catch (err) {
        console.error('Error sorting entries:', err);
        res.status(500).json({
            error: 'Sort failed',
            details: err.message
        });
    }
});

// 8. EXPORT - Export all data to export.txt
app.get('/api/export', async (req, res) => {
    try {
        const entries = await Vault.find({}).sort({ createdAt: -1 });
        
        let exportContent = '='.repeat(80) + '\n';
        exportContent += '                    VAULT DATA EXPORT\n';
        exportContent += '='.repeat(80) + '\n\n';
        exportContent += `Export Date: ${new Date().toISOString()}\n`;
        exportContent += `Total Entries: ${entries.length}\n\n`;
        exportContent += '='.repeat(80) + '\n\n';
        
        entries.forEach((entry, index) => {
            exportContent += `Entry #${index + 1}\n`;
            exportContent += '-'.repeat(80) + '\n';
            exportContent += `ID: ${entry._id}\n`;
            exportContent += `Name: ${entry.name}\n`;
            exportContent += `Category: ${entry.category}\n`;
            exportContent += `Tags: ${entry.tags.join(', ') || 'None'}\n`;
            exportContent += `Created: ${entry.createdAt.toISOString()}\n`;
            exportContent += `Updated: ${entry.updatedAt.toISOString()}\n`;
            exportContent += `\nContent:\n${entry.content}\n`;
            exportContent += '\n' + '='.repeat(80) + '\n\n';
        });
        
        const exportPath = path.join(__dirname, 'export.txt');
        await fs.writeFile(exportPath, exportContent);
        
        res.json({
            message: 'Data exported successfully',
            file: 'export.txt',
            path: exportPath,
            entries: entries.length
        });
    } catch (err) {
        console.error('Error exporting data:', err);
        res.status(500).json({
            error: 'Export failed',
            details: err.message
        });
    }
});

// 9. STATISTICS - Display data statistics
app.get('/api/stats', async (req, res) => {
    try {
        const totalEntries = await Vault.countDocuments();
        
        // Count by category
        const categoryCounts = await Vault.aggregate([
            {
                $group: {
                    _id: '$category',
                    count: { $sum: 1 }
                }
            },
            {
                $sort: { count: -1 }
            }
        ]);
        
        // Recent activity (last 7 days)
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        
        const recentActivity = await Vault.countDocuments({
            createdAt: { $gte: sevenDaysAgo }
        });
        
        // Get all tags and count them
        const allEntries = await Vault.find({}, 'tags');
        const tagCounts = {};
        
        allEntries.forEach(entry => {
            entry.tags.forEach(tag => {
                tagCounts[tag] = (tagCounts[tag] || 0) + 1;
            });
        });
        
        const topTags = Object.entries(tagCounts)
            .sort(([, a], [, b]) => b - a)
            .slice(0, 10)
            .map(([tag, count]) => ({ tag, count }));
        
        // Oldest and newest entries
        const oldestEntry = await Vault.findOne().sort({ createdAt: 1 });
        const newestEntry = await Vault.findOne().sort({ createdAt: -1 });
        
        res.json({
            summary: {
                totalEntries,
                recentActivity: {
                    count: recentActivity,
                    period: 'last 7 days'
                },
                oldestEntry: oldestEntry ? {
                    name: oldestEntry.name,
                    date: oldestEntry.createdAt
                } : null,
                newestEntry: newestEntry ? {
                    name: newestEntry.name,
                    date: newestEntry.createdAt
                } : null
            },
            categories: categoryCounts,
            topTags: topTags,
            storage: {
                note: 'Using MongoDB - efficient storage',
                estimatedSize: `${totalEntries * 0.5}KB (approximate)`
            }
        });
    } catch (err) {
        console.error('Error fetching statistics:', err);
        res.status(500).json({
            error: 'Failed to fetch statistics',
            details: err.message
        });
    }
});

// 10. BACKUPS - List all backups
app.get('/api/backups', async (req, res) => {
    try {
        const files = await fs.readdir(BACKUPS_DIR);
        
        const backups = files.filter(file => file.endsWith('.json'));
        
        const backupDetails = await Promise.all(
            backups.map(async (file) => {
                const stats = await fs.stat(path.join(BACKUPS_DIR, file));
                return {
                    filename: file,
                    size: `${(stats.size / 1024).toFixed(2)} KB`,
                    created: stats.birthtime
                };
            })
        );
        
        res.json({
            count: backups.length,
            backups: backupDetails.sort((a, b) => b.created - a.created)
        });
    } catch (err) {
        console.error('Error listing backups:', err);
        res.status(500).json({
            error: 'Failed to list backups',
            details: err.message
        });
    }
});

// Health Check
app.get('/health', (req, res) => {
    const healthStatus = {
        status: 'OK',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected',
        mongodb: {
            host: mongoose.connection.host,
            name: mongoose.connection.name,
            state: mongoose.connection.readyState
        }
    };
    
    res.json(healthStatus);
});

// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        error: 'Endpoint not found',
        path: req.path,
        method: req.method
    });
});

// Error Handler
app.use((err, req, res, next) => {
    console.error('Server error:', err);
    res.status(500).json({
        error: 'Internal server error',
        message: err.message
    });
});

// Initialize and Start Server
async function startServer() {
    try {
        await ensureBackupsDir();
        
        app.listen(PORT, () => {
            console.log('='.repeat(60));
            console.log('🚀 Vault API Server Started');
            console.log('='.repeat(60));
            console.log(`📡 Server running on: http://localhost:${PORT}`);
            console.log(`🗄️  MongoDB: ${mongoose.connection.readyState === 1 ? 'Connected' : 'Connecting...'}`);
            console.log(`📁 Backups directory: ${BACKUPS_DIR}`);
            console.log(`⏰ Started at: ${new Date().toISOString()}`);
            console.log('='.repeat(60));
            console.log('\n📚 API Endpoints:');
            console.log(`   GET    /                    - API information`);
            console.log(`   GET    /health              - Health check`);
            console.log(`   POST   /api/vault           - Create entry`);
            console.log(`   GET    /api/vault           - Get all entries`);
            console.log(`   GET    /api/vault/:id       - Get one entry`);
            console.log(`   PUT    /api/vault/:id       - Update entry`);
            console.log(`   DELETE /api/vault/:id       - Delete entry`);
            console.log(`   GET    /api/vault/search    - Search entries`);
            console.log(`   GET    /api/vault/sort      - Sort entries`);
            console.log(`   GET    /api/export          - Export to file`);
            console.log(`   GET    /api/stats           - View statistics`);
            console.log(`   GET    /api/backups         - List backups`);
            console.log('='.repeat(60));
        });
    } catch (err) {
        console.error('❌ Failed to start server:', err);
        process.exit(1);
    }
}

// Graceful shutdown
process.on('SIGTERM', async () => {
    console.log('\n🛑 SIGTERM received, shutting down gracefully...');
    await mongoose.connection.close();
    console.log('✅ MongoDB connection closed');
    process.exit(0);
});

process.on('SIGINT', async () => {
    console.log('\n🛑 SIGINT received, shutting down gracefully...');
    await mongoose.connection.close();
    console.log('✅ MongoDB connection closed');
    process.exit(0);
});

// Start the server
startServer();

module.exports = app;

